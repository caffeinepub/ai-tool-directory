import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type Tool = {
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

  module Tool {
    public func compareByUpvotes(t1 : Tool, t2 : Tool) : Order.Order {
      Nat.compare(t2.upvotes, t1.upvotes);
    };
  };

  type SearchResult = {
    tools : [Tool];
    totalResults : Nat;
  };

  let tools = Map.empty<Nat, Tool>();
  var currentId = 0;

  // Initialize with sample tools
  public shared ({ caller }) func initialize() : async () {
    if (tools.isEmpty()) {
      let sampleTools = [
        {
          id = 1;
          name = "Writesonic";
          description = "AI writing assistant for blogs, ads, emails";
          longDescription = "Writesonic leverages advanced AI to help you craft compelling blog posts, ads, product descriptions, and emails in minutes. Its intuitive interface and SEO optimization tools make it perfect for content marketers and businesses looking to scale their content production.";
          category = "Writing";
          tags = [ "copywriting", "ads", "emails" ];
          websiteUrl = "https://writesonic.com";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 2;
          name = "Midjourney";
          description = "AI image generation with text prompts";
          longDescription = "Midjourney transforms your written descriptions into stunning visuals using advanced AI algorithms. Simply provide a text prompt, and Midjourney will generate unique images, perfect for creative projects, marketing materials, and inspiration.";
          category = "Image Generation";
          tags = [ "art", "images", "prompts" ];
          websiteUrl = "https://midjourney.com";
          pricingModel = "Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 3;
          name = "GitHub Copilot";
          description = "AI code completion tool for developers";
          longDescription = "GitHub Copilot acts as your AI pair programmer, providing intelligent code suggestions as you type. It supports multiple programming languages and frameworks, helping you write code faster, reduce errors, and learn new techniques.";
          category = "Code";
          tags = [ "programming", "IDE", "developer" ];
          websiteUrl = "https://github.com/features/copilot";
          pricingModel = "Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 4;
          name = "Otter.ai";
          description = "Automatic meeting transcription & notes";
          longDescription = "Otter.ai uses advanced speech recognition to transcribe meetings, interviews, and lectures in real-time. Its smart features allow you to search, highlight, and organize important information, making collaboration and knowledge sharing easier than ever.";
          category = "Productivity";
          tags = [ "transcription", "meetings", "notes" ];
          websiteUrl = "https://otter.ai";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = false;
          dateAdded = Time.now();
        },
        {
          id = 5;
          name = "ChatGPT";
          description = "Conversational AI chatbot";
          longDescription = "ChatGPT leverages advanced natural language processing to engage in dynamic conversations. Whether you need help with information, task automation, or creative writing, ChatGPT adapts to your needs in real-time.";
          category = "Writing";
          tags = [ "chatbot", "assistant", "Q&A" ];
          websiteUrl = "https://chat.openai.com";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 6;
          name = "Grammarly";
          description = "AI-powered writing assistant";
          longDescription = "Grammarly helps you write mistake-free and impactful communications. It offers advanced grammar, punctuation, and style checks, as well as suggestions for clarity and conciseness, ensuring professional quality content every time.";
          category = "Writing";
          tags = [ "grammar", "spelling", "proofreading" ];
          websiteUrl = "https://grammarly.com";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = false;
          dateAdded = Time.now();
        },
        {
          id = 7;
          name = "DALL-E 2";
          description = "Text-to-image AI generator";
          longDescription = "DALL-E 2 brings your imagination to life by generating unique images based on your text prompts. From realistic photos to abstract art, DALL-E 2 pushes the boundaries of visual creativity and design.";
          category = "Image Generation";
          tags = [ "art", "images", "visual" ];
          websiteUrl = "https://openai.com/dall-e-2";
          pricingModel = "Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 8;
          name = "Notion AI";
          description = "AI-powered productivity workspace";
          longDescription = "Notion AI combines documents, tasks, wikis, and databases in one collaborative workspace. Its intelligence features streamline note-taking, project management, and knowledge organization for individuals and teams.";
          category = "Productivity";
          tags = [ "workflow", "notes", "tasks" ];
          websiteUrl = "https://notion.so/ai";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = false;
          dateAdded = Time.now();
        },
        {
          id = 9;
          name = "Perplexity AI";
          description = "AI research assistant for complex queries";
          longDescription = "Perplexity AI utilizes large language models to provide accurate and contextually relevant answers to complex questions. It's an invaluable tool for researchers, students, and professionals seeking deep insights and reliable information.";
          category = "Research";
          tags = [ "search", "assistant", "answers" ];
          websiteUrl = "https://perplexity.ai";
          pricingModel = "Free";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 10;
          name = "Jasper";
          description = "AI writing assistant for businesses";
          longDescription = "Jasper helps businesses generate high-quality marketing content, blog posts, and product descriptions using advanced AI. It optimizes for SEO and brand voice, enabling teams to scale content production efficiently.";
          category = "Writing";
          tags = [ "copywriting", "marketing", "SEO" ];
          websiteUrl = "https://jasper.ai";
          pricingModel = "Paid";
          upvotes = 0;
          featured = true;
          dateAdded = Time.now();
        },
        {
          id = 11;
          name = "Stable Diffusion";
          description = "Open source AI image generator";
          longDescription = "Stable Diffusion is a powerful open-source tool for generating images and art from text prompts. Developers can customize and fine-tune the models for specific use cases in creative and commercial projects.";
          category = "Image Generation";
          tags = [ "art", "open-source", "customization" ];
          websiteUrl = "https://stability.ai";
          pricingModel = "Free";
          upvotes = 0;
          featured = false;
          dateAdded = Time.now();
        },
        {
          id = 12;
          name = "Fathom";
          description = "AI meeting recorder and summarizer";
          longDescription = "Fathom records, transcribes, and summarizes meetings automatically. Its features include automatic action item tracking, speaker identification, and seamless integration with popular productivity tools.";
          category = "Productivity";
          tags = [ "meetings", "transcription", "summary" ];
          websiteUrl = "https://fathom.video";
          pricingModel = "Free & Paid";
          upvotes = 0;
          featured = false;
          dateAdded = Time.now();
        },
      ];

      for (tool in sampleTools.values()) {
        tools.add(tool.id, tool);
      };
      currentId := 13;
    };
  };

  public shared ({ caller }) func addTool(name : Text, description : Text, longDescription : Text, category : Text, tags : [Text], websiteUrl : Text, pricingModel : Text, featured : Bool) : async Nat {
    let tool : Tool = {
      id = currentId;
      name;
      description;
      longDescription;
      category;
      tags;
      websiteUrl;
      pricingModel;
      upvotes = 0;
      featured;
      dateAdded = Time.now();
    };
    tools.add(currentId, tool);
    currentId += 1;
    currentId - 1;
  };

  public query ({ caller }) func getToolById(id : Nat) : async ?Tool {
    tools.get(id);
  };

  public shared ({ caller }) func upvoteTool(id : Nat) : async () {
    switch (tools.get(id)) {
      case (null) { Runtime.trap("Tool not found!") };
      case (?tool) {
        let updatedTool : Tool = {
          id = tool.id;
          name = tool.name;
          description = tool.description;
          longDescription = tool.longDescription;
          category = tool.category;
          tags = tool.tags;
          websiteUrl = tool.websiteUrl;
          pricingModel = tool.pricingModel;
          upvotes = tool.upvotes + 1 : Nat;
          featured = tool.featured;
          dateAdded = tool.dateAdded;
        };
        tools.add(id, updatedTool);
      };
    };
  };

  public query ({ caller }) func listAllTools(searchText : ?Text, categoryFilter : ?Text) : async SearchResult {
    let filteredToolsList = List.empty<Tool>();

    for ((_, tool) in tools.entries()) {
      var matches = true;

      switch (searchText) {
        case (?text) {
          let lcName = tool.name.toLower();
          let lcDesc = tool.description.toLower();
          let lcSearch = text.toLower();
          if (not (lcName.contains(#text lcSearch) or lcDesc.contains(#text lcSearch))) {
            matches := false;
          };
        };
        case (null) {};
      };

      switch (categoryFilter) {
        case (?category) {
          if (tool.category != category) { matches := false };
        };
        case (null) {};
      };

      if (matches) {
        filteredToolsList.add(tool);
      };
    };

    let filteredToolsArray = filteredToolsList.toArray();

    {
      tools = filteredToolsArray;
      totalResults = filteredToolsArray.size();
    };
  };

  public query ({ caller }) func getAllCategories() : async [Text] {
    let categoriesSet = Map.empty<Text, ()>();

    for ((_, tool) in tools.entries()) {
      categoriesSet.add(tool.category, ());
    };

    let categoriesList = List.empty<Text>();
    for ((category, _) in categoriesSet.entries()) {
      categoriesList.add(category);
    };

    categoriesList.toArray();
  };

  public query ({ caller }) func getFeaturedTools() : async [Tool] {
    tools.values().toArray().filter(func(tool) { tool.featured });
  };

  public query ({ caller }) func getMostUpvotedTools() : async [Tool] {
    tools.values().toArray().sort(Tool.compareByUpvotes);
  };

  public query ({ caller }) func getTotalToolCount() : async Nat {
    tools.size();
  };

  public query ({ caller }) func getToolsByCategory(category : Text) : async [Tool] {
    let filtered = tools.values().toArray().filter(
      func(tool) { tool.category == category }
    );
    filtered;
  };
};
