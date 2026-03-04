import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Tool = {
    id : Nat;
    name : Text;
    description : Text;
    category : Category;
    url : Text;
    logoUrl : Text;
    upvotes : Nat;
    submittedAt : Int;
  };

  module Tool {
    public func compareByUpvotes(t1 : Tool, t2 : Tool) : Order.Order {
      Nat.compare(t2.upvotes, t1.upvotes);
    };
  };

  type Category = {
    #Writing;
    #Code;
    #ImageGeneration;
    #Productivity;
    #Research;
    #Audio;
    #Video;
    #Other;
  };

  // To sort #featured tools to top
  func compareToolsByFeatured(tool1 : Tool, tool2 : Tool) : Order.Order {
    switch (tool1.category, tool2.category) {
      case (#Other, _) { #greater };
      case (_, #Other) { #less };
      case (_, _) { #equal };
    };
  };

  public type NewToolInput = {
    name : Text;
    description : Text;
    category : Category;
    url : Text;
    logoUrl : Text;
  };

  let tools = Map.empty<Nat, Tool>();
  var lastId = 12;

  func seedTools() {
    let now = Time.now();

    // Check if tools are already seeded
    if (tools.isEmpty()) {
      // Writing tools
      tools.add(
        1,
        {
          id = 1;
          name = "ChatGPT";
          description = "AI chatbot for writing & communication";
          category = #Writing;
          url = "https://chat.openai.com";
          logoUrl = "https://seeklogo.com/images/C/chatgpt-logo-02AFA704B5-seeklogo.com.png";
          upvotes = 120;
          submittedAt = now;
        },
      );
      tools.add(
        2,
        {
          id = 2;
          name = "Jasper";
          description = "AI writing assistant for businesses";
          category = #Writing;
          url = "https://jasper.ai";
          logoUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Jasper_%28app%29_logo.svg/800px-Jasper_%28app%29_logo.svg.png";
          upvotes = 80;
          submittedAt = now;
        },
      );
      tools.add(
        3,
        {
          id = 3;
          name = "Copy.ai";
          description = "AI-powered content & copywriting";
          category = #Writing;
          url = "https://copy.ai";
          logoUrl = "https://cdn.brandfetch.io/api/v2/brands/icons?id=MH4jSZjkO2&id_type=text&format=svg";
          upvotes = 60;
          submittedAt = now;
        },
      );

      // Code tools
      tools.add(
        4,
        {
          id = 4;
          name = "GitHub Copilot";
          description = "AI code completion tool";
          category = #Code;
          url = "https://github.com/features/copilot";
          logoUrl = "https://github.githubassets.com/images/modules/site/home-copilot-logo.svg";
          upvotes = 110;
          submittedAt = now;
        },
      );
      tools.add(
        5,
        {
          id = 5;
          name = "Cursor";
          description = "AI-powered code search & navigation";
          category = #Code;
          url = "https://cursor.so";
          logoUrl = "https://welcome.cursor.so/og.png";
          upvotes = 75;
          submittedAt = now;
        },
      );
      tools.add(
        6,
        {
          id = 6;
          name = "Tabnine";
          description = "AI code completion for developers";
          category = #Code;
          url = "https://tabnine.com";
          logoUrl = "https://www.tabnine.com/images/tabnine-logo-material.png";
          upvotes = 55;
          submittedAt = now;
        },
      );

      // Image Generation tools
      tools.add(
        7,
        {
          id = 7;
          name = "Midjourney";
          description = "AI-generated images from text prompts";
          category = #ImageGeneration;
          url = "https://midjourney.com";
          logoUrl = "https://pbs.twimg.com/profile_images/1534526700524460032/-_SivoHZ_400x400.jpg";
          upvotes = 130;
          submittedAt = now;
        },
      );
      tools.add(
        8,
        {
          id = 8;
          name = "DALL-E 3";
          description = "OpenAI text-to-image generator";
          category = #ImageGeneration;
          url = "https://labs.openai.com";
          logoUrl = "https://upload.wikimedia.org/wikipedia/commons/f/fe/DALL%C2%B7E_logo.svg";
          upvotes = 110;
          submittedAt = now;
        },
      );
      tools.add(
        9,
        {
          id = 9;
          name = "Stable Diffusion";
          description = "Open source image generation model";
          category = #ImageGeneration;
          url = "https://stability.ai/stable-diffusion";
          logoUrl = "https://huggingface.co/datasets/huggingface/brand-assets/resolve/main/stable-diffusion/icon.png";
          upvotes = 95;
          submittedAt = now;
        },
      );

      // Productivity tools
      tools.add(
        10,
        {
          id = 10;
          name = "Notion AI";
          description = "AI-enhanced workspace & productivity";
          category = #Productivity;
          url = "https://notion.so/ai";
          logoUrl = "https://static-00.iconduck.com/assets.00/notion-icon-512x512-4j348ly3.png";
          upvotes = 70;
          submittedAt = now;
        },
      );
      tools.add(
        11,
        {
          id = 11;
          name = "Otter.ai";
          description = "AI-powered meeting transcription tool";
          category = #Productivity;
          url = "https://otter.ai";
          logoUrl = "https://global-uploads.webflow.com/63fe82b2ed3cea5ebb2af5c3/63fe82b2ed3cea6f212af6ee_otter_ai_logo_blue.png";
          upvotes = 50;
          submittedAt = now;
        },
      );

      // Research tool
      tools.add(
        12,
        {
          id = 12;
          name = "Perplexity AI";
          description = "AI research assistant for knowledge search";
          category = #Research;
          url = "https://perplexity.ai";
          logoUrl = "https://static-00.iconduck.com/assets.00/omega-symbol-icon-256x256-rjhhjnyz.png";
          upvotes = 65;
          submittedAt = now;
        },
      );
    };
  };

  public shared ({ caller }) func submitTool(newTool : NewToolInput) : async Nat {
    seedTools();

    let tool : Tool = {
      id = lastId + 1;
      name = newTool.name;
      description = newTool.description;
      category = newTool.category;
      url = newTool.url;
      logoUrl = newTool.logoUrl;
      upvotes = 0;
      submittedAt = Time.now();
    };
    tools.add(tool.id, tool);

    lastId += 1;
    lastId;
  };

  public shared ({ caller }) func upvoteTool(id : Nat) : async () {
    switch (tools.get(id)) {
      case (null) { Runtime.trap("Tool with id " # id.toText() # " not found!") };
      case (?tool) {
        let updatedTool = {
          tool with upvotes = tool.upvotes + 1;
        };
        tools.add(id, updatedTool);
      };
    };
  };

  public query ({ caller }) func getAllTools() : async [Tool] {
    seedTools();
    let sorted = tools.values().toArray().sort(Tool.compareByUpvotes);
    sorted;
  };

  public query ({ caller }) func getTool(id : Nat) : async ?Tool {
    seedTools();
    tools.get(id);
  };

  public query ({ caller }) func searchTools(keyword : Text) : async [Tool] {
    seedTools();

    let cleaned = keyword.toLower().trim(#char (Char.fromNat32(32)));
    if (cleaned.size() == 0) {
      return [];
    };

    let resultList = List.empty<Tool>();
    for ((_, tool) in tools.entries()) {
      let nameMatch = tool.name.toLower().contains(#text cleaned);
      let descMatch = tool.description.toLower().contains(#text cleaned);

      if (nameMatch or descMatch) {
        resultList.add(tool);
      };
    };

    let results = resultList.toArray();
    results.sort(Tool.compareByUpvotes);
  };

  public query ({ caller }) func filterByCategory(category : Category) : async [Tool] {
    seedTools();

    let filtered = tools.values().toArray().filter(
      func(tool) { tool.category == category }
    );

    filtered.sort(Tool.compareByUpvotes);
  };

  public query ({ caller }) func getFeaturedTools() : async [Tool] {
    seedTools();

    let filteredArray = tools.values().toArray().filter(
      func(tool) {
        switch (tool.category) {
          case (#Other) { false };
          case (_) { true };
        };
      }
    );

    filteredArray.sort(Tool.compareByUpvotes);
  };

  public query ({ caller }) func getCategoryName(category : Category) : async Text {
    switch (category) {
      case (#Writing) { "Writing" };
      case (#Code) { "Code" };
      case (#ImageGeneration) { "Image Generation" };
      case (#Productivity) { "Productivity" };
      case (#Research) { "Research" };
      case (#Audio) { "Audio" };
      case (#Video) { "Video" };
      case (#Other) { "Other" };
    };
  };
};
