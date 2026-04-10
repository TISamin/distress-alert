import Types "../types/emergency-contact";
import Lib "../lib/emergency-contact";

mixin (contact : { var value : ?Types.EmergencyContact }) {

  /// Store or update the single emergency contact.
  public shared func setContact(phone : Text, email : Text) : async () {
    contact.value := ?Lib.buildContact(phone, email);
  };

  /// Retrieve the current emergency contact settings.
  public shared query func getContact() : async ?Types.EmergencyContact {
    Lib.getContact(contact.value);
  };

  /// Confirm alert readiness — returns ok if a contact is configured.
  public shared func sendAlert() : async Types.AlertResult {
    switch (contact.value) {
      case null {
        #err("No emergency contact configured.");
      };
      case (?_c) {
        #ok;
      };
    };
  };
};
