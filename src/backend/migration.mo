import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";

module {
  public type OldTool = {
    id : Nat;
    name : Text;
    description : Text;
    longDescription : Text;
    category : Text;
    tags : [Text];
    websiteUrl : Text;
    pricingModel : Text;
    upvotes : Nat;
    featured : Bool;
    dateAdded : Int;
  };

  public type OldActor = {
    tools : Map.Map<Nat, OldTool>;
    currentId : Nat;
  };

  public type NewTool = {
    id : Nat;
    name : Text;
    description : Text;
    category : {
      #Writing;
      #Code;
      #ImageGeneration;
      #Productivity;
      #Research;
      #Audio;
      #Video;
      #Other;
    };
    url : Text;
    logoUrl : Text;
    upvotes : Nat;
    submittedAt : Int;
  };

  public type NewActor = {
    tools : Map.Map<Nat, NewTool>;
    lastId : Nat;
  };

  func convertCategory(oldCategory : Text) : {
    #Writing;
    #Code;
    #ImageGeneration;
    #Productivity;
    #Research;
    #Audio;
    #Video;
    #Other;
  } {
    let lower = oldCategory.toLower();
    if (lower.contains(#text "writing")) {
      #Writing;
    } else if (lower.contains(#text "code")) {
      #Code;
    } else if (lower.contains(#text "image")) {
      #ImageGeneration;
    } else if (lower.contains(#text "productivity")) {
      #Productivity;
    } else if (lower.contains(#text "research")) {
      #Research;
    } else {
      #Other;
    };
  };

  public func run(old : OldActor) : NewActor {
    let newTools = old.tools.map<Nat, OldTool, NewTool>(
      func(_, oldTool) {
        {
          id = oldTool.id;
          name = oldTool.name;
          description = oldTool.description;
          category = convertCategory(oldTool.category);
          url = oldTool.websiteUrl;
          logoUrl = ""; // New field, no corresponding old data
          upvotes = oldTool.upvotes;
          submittedAt = oldTool.dateAdded;
        };
      }
    );
    {
      tools = newTools;
      lastId = old.currentId;
    };
  };
};
