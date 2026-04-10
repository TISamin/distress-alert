import Types "types/emergency-contact";
import EmergencyContactMixin "mixins/emergency-contact-api";

actor {
  var emergencyContact : ?Types.EmergencyContact = null;

  include EmergencyContactMixin({ var value = emergencyContact });
};
