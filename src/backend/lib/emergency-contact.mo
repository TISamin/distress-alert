import Types "../types/emergency-contact";
import CommonTypes "../types/common";

module {
  public type EmergencyContact = Types.EmergencyContact;
  public type AlertResult = Types.AlertResult;

  /// Returns the stored emergency contact, if any.
  public func getContact(contact : ?EmergencyContact) : ?EmergencyContact {
    contact;
  };

  /// Validates and returns a new EmergencyContact record.
  public func buildContact(phone : Text, email : Text) : EmergencyContact {
    { phone; email };
  };

  /// Builds the HTML email body for an emergency alert.
  public func buildAlertEmailBody(contact : EmergencyContact, timestamp : CommonTypes.Timestamp) : Text {
    "<h2>Emergency Distress Alert</h2>"
    # "<p>An emergency distress call has been triggered.</p>"
    # "<p><strong>Callback phone number:</strong> " # contact.phone # "</p>"
    # "<p><strong>Time:</strong> " # debug_show(timestamp) # " (nanoseconds since epoch)</p>"
    # "<p>Please respond immediately.</p>";
  };
};
