import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Option "mo:core/Option";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";



actor {
  type Signup = {
    name : Text;
    email : Text;
  };

  type BuildPrompt = {
    userId : Principal;
    prompt : Text;
  };

  type FAQItem = {
    question : Text;
    answer : Text;
  };

  module FAQItem {
    public func compare(faq1 : FAQItem, faq2 : FAQItem) : Order.Order {
      Text.compare(faq1.question, faq2.question);
    };
  };

  let signups = Map.empty<Text, Signup>();
  let buildPrompts = Map.empty<Nat, BuildPrompt>();
  let faqs = Map.empty<Nat, FAQItem>();

  var buildPromptId = 0;
  var faqId = 0;

  // User Profiles (principal -> name)
  let userProfiles = Map.empty<Principal, Text>();

  // Project type and status
  type ProjectStatus = {
    #draft;
    #building;
    #deployed;
  };

  type Project = {
    name : Text;
    prompt : Text;
    status : ProjectStatus;
    liveUrl : ?Text;
    createdAt : Int;
    htmlContent : ?Text;
  };

  // Projects (principal -> list of projects)
  let userProjects = Map.empty<Principal, [Project]>();

  // Role-based access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public shared ({ caller }) func saveCallerUserProfile(name : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, name);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(userId : Principal) : async ?Text {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(userId);
  };

  // Legacy function - kept for backward compatibility
  public shared ({ caller }) func createUserProfile(name : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    userProfiles.add(caller, name);
  };

  // Project Management
  public shared ({ caller }) func createProject(name : Text, prompt : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };
    let newProject : Project = {
      name;
      prompt;
      status = #draft;
      liveUrl = null;
      createdAt = Time.now();
      htmlContent = null;
    };
    let existingProjects = userProjects.get(caller).get([]);
    userProjects.add(caller, existingProjects.concat([newProject]));
  };

  public query ({ caller }) func getOwnProjects() : async [Project] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view projects");
    };
    userProjects.get(caller).get([]);
  };

  public query ({ caller }) func getProjectsByUser(userId : Principal) : async [Project] {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own projects or admin can view all");
    };
    userProjects.get(userId).get([]);
  };

  public shared ({ caller }) func updateProjectStatus(projectName : Text, newStatus : ProjectStatus) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can update projects");
    };
    let projects = userProjects.get(caller).get([]);
    // Verify the project exists and belongs to the caller
    let projectExists = projects.filter(func(p) { p.name == projectName }).size() > 0;
    if (not projectExists) {
      Runtime.trap("Project not found or you don't have permission to update it");
    };
    let updatedProjects = projects.map(func(project) { 
      if (project.name == projectName) { 
        { project with status = newStatus } 
      } else { 
        project 
      } 
    });
    userProjects.add(caller, updatedProjects);
  };

  public shared ({ caller }) func saveProjectHtml(projectName : Text, html : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save project HTML");
    };
    let projects = userProjects.get(caller).get([]);
    let foundProject = projects.find(func(project) { project.name == projectName });
    if (not foundProject.isSome()) {
      Runtime.trap("Project not found or you don't have permission to update it");
    };
    let updatedProjects = projects.map(func(project) { 
      if (project.name == projectName) { 
        { project with htmlContent = ?html } 
      } else { 
        project 
      } 
    });
    userProjects.add(caller, updatedProjects);
  };

  public query ({ caller }) func getProjectHtml(projectName : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view project HTML");
    };
    let projects = userProjects.get(caller).get([]);
    let projectWithHtml = projects.find(
      func(project) {
        project.name == projectName and project.htmlContent.isSome();
      }
    );
    switch (projectWithHtml) {
      case (null) { Runtime.trap("Project or HTML content not found") };
      case (?project) { project.htmlContent.unwrap() };
    };
  };

  // Waitlist/Signup - Public access (no authentication required)
  public shared ({ caller }) func addSignup(name : Text, email : Text) : async () {
    if (signups.containsKey(email)) {
      Runtime.trap("This email is already signed up");
    };
    let signup : Signup = { name; email };
    signups.add(email, signup);
  };

  // Build Prompts - Authenticated users to add, admin to view/delete
  public shared ({ caller }) func addBuildPrompt(prompt : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add build prompts");
    };
    let newPrompt : BuildPrompt = {
      userId = caller;
      prompt;
    };
    buildPrompts.add(buildPromptId, newPrompt);
    buildPromptId += 1;
  };

  public query ({ caller }) func getBuildPrompts() : async [BuildPrompt] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    buildPrompts.values().toArray();
  };

  public shared ({ caller }) func deleteBuildPrompt(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (not buildPrompts.containsKey(id)) {
      Runtime.trap("Build prompt does not exist");
    };
    buildPrompts.remove(id);
  };

  // FAQ Management - Admin to add/delete, public to read
  public shared ({ caller }) func addFAQ(question : Text, answer : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let faqItem : FAQItem = { question; answer };
    faqs.add(faqId, faqItem);
    faqId += 1;
  };

  public query ({ caller }) func getAllFAQs() : async [FAQItem] {
    faqs.values().toArray();
  };

  public shared ({ caller }) func deleteFAQ(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (not faqs.containsKey(id)) {
      Runtime.trap("FAQ item does not exist");
    };
    faqs.remove(id);
  };

  // Admin Functions
  public query ({ caller }) func getSignups() : async [Signup] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    signups.values().toArray();
  };

  public query ({ caller }) func getAllUserProfilesByAdmin() : async [Text] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    userProfiles.values().toArray();
  };

  public query ({ caller }) func isAdmin() : async Bool {
    if (caller.isAnonymous()) {
      false;
    } else {
      AccessControl.isAdmin(accessControlState, caller);
    };
  };
};
