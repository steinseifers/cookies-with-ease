(function( $ ) {
  "use strict";

jQuery(document).ready(function($){

  // Note: window.confirm() here is purely a UX convenience (prevents accidental
  // clicks). The actual protection of the reset action happens server-side in
  // stein-cookies-with-ease.php via wp_nonce_field()/check_admin_referer() and current_user_can()
  // - an attacker can bypass this client-side dialog at will.
  $(".confirm").click(function() {
    return window.confirm("Reset to default settings?");
  });

  // "Essential" purpose implies "Required": tick and lock the checkbox.
  // The server enforces this too; the lock is only for clarity.
  var $purpose = $("#klaro_purposes"), $required = $("#klaro_required"), $note = $("#klaro_required_note");
  var requiredBefore = $required.prop("checked");
  function syncEssential() {
    var essential = $purpose.val() === "essential";
    if (essential && !$required.prop("disabled")) {
      requiredBefore = $required.prop("checked");
      $required.prop("checked", true);
    } else if (!essential && $required.prop("disabled")) {
      $required.prop("checked", requiredBefore);
    }
    $required.prop("disabled", essential);
    $note.toggle(essential);
  }
  if ($purpose.length && $required.length) {
    $purpose.on("change", syncEssential);
    syncEssential();
  }

  $(".cookieswithease-scheme-pill input[type=radio]").change(function() {
    $(".cookieswithease-scheme-option").removeClass("is-active");
    $(this).closest(".cookieswithease-scheme-option").addClass("is-active");
  });

});

})(jQuery);
