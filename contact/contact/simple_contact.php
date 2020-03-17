<?php
/**
 * Author: Nik Zaugg, Pascal Zehnder
 * Date: 14/12/2018
 */

include("../config.php");
include("../resources/simple_mail/class.simple_mail.php");
include('languages/lang_de.php');

/* ---- Define Mailing contacts ---- */
$mailaddress_technical = $GLOBALS['CONFIG']['mailaddress_technical'];
$mailaddress_wb = $GLOBALS['CONFIG']['mailaddress_wb'];

/* ---- Dev Config ---- */
$isProduction = true;
$dev_email = "dimitri.kohler@bf.uzh.ch"

?>

<html>

<head>
  <meta charset="utf-8">
  <title>Contact</title>

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/reset.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/button.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/checkbox.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/form.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/grid.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/transition.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/modal.min.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/dimmer.min.css" />

  <script src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/checkbox.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/form.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/transition.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/modal.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.4.1/components/dimmer.min.js"></script>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/3.6.2/iframeResizer.contentWindow.min.js"></script>

  <script src='https://www.google.com/recaptcha/api.js'></script>

  <!-- Customized CSS -->
  <link rel="stylesheet" href="../resources/css/simple_contact.css" />
</head>

<body>

  <?php

    if($_POST['submit'] == 'submit') {
        $secretKey = '6LeK3yMTAAAAABrh4oe75v0FGFXfQABuJNML1O-1';
        $response = file_get_contents("https://www.google.com/recaptcha/api/siteverify?secret=" .
            $secretKey . "&response=" . $_POST['g-recaptcha-response']
        );
        $responseData = json_decode($response);

        if($responseData->success) {
            $mail = new SimpleMail();
            $mail_to_user = new SimpleMail();

            /**********************************/
            /* EMAIL TEXT AN WEITERBILDUNG    */
            /**********************************/
            $mail_subject = "Feedback Digitale Visualisierung";
            $mail_message_to_WB = "<html><body><table style='font-family: Calibri; font-size: 11pt;'><col id='messageTable'><col>";
            $mail_message_to_WB .= "<tr><td>Betreff:</td><td>" . $_POST['subject'] . '</td></tr>';
            $mail_message_to_WB .= "<tr><td valign='top'>Bemerkungen:</td><td>" . str_replace("\n", "<br>", $_POST['message']) . "</td></tr>" . '</table>';
            $mail_message_to_WB .= "</body></html>";

            /**********************************/
            /* Construct Mail to WB Mailbox   */
            /**********************************/
            $mail->addGenericHeader('X-Mailer', 'PHP/' . phpversion());
            $mail->addGenericHeader('Content-Type', 'text/html; charset="utf-8"');
            if($isProduction){
              $mail->setTo($mailaddress_wb, 'Finance Weiterbildung');
            }  else {
              $mail->setTo($dev_email, 'Finance-Weiterbildung');
            }
            $mail->setFrom($_POST['mail'], $_POST['first_name'] . " " . $_POST['last_name']);
            $mail->setSubject($mail_subject);
            $mail->setMessage($mail_message_to_WB);
            $mail->send();

            /*************************************/
            /* ANZEIGE NACH ABSENDEN AUF WEBSITE */
            /*************************************/
            echo $message_to_user;

        } else { // Spam
            echo $lang['validation']['recaptcha'];
        }
    } else {
    ?>

  <form class="ui form" method="post" accept-charset="UTF-16">
    <div class="ui padded grid container">
      <div class="row">
        <div class="column">
          <div class="required field">
            <label>
              <?php echo $lang['input_titles']['subject'] ?></label>
            <input type="text" name="subject" placeholder="<?php echo $lang['placeholders']['subject'] ?>">
          </div>
        </div>
      </div>
      <div class="row">
        <div class="column">
          <div class="required field">
            <label>
              <?php echo $lang['input_titles']['mail'] ?></label>
            <input type="text" name="mail" placeholder="<?php echo $lang['placeholders']['mail'] ?>">
          </div>
        </div>
      </div>
      <div class="row">
        <div class="column">
          <div class="field">
            <label>
              <?php echo $lang['input_titles']['message'] ?></label>
            <textarea rows="12" name="message"></textarea>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="column">
          <div class="required field">
            <div class="ui checkbox">
              <input type="checkbox" name="privacy" id="privacy">
              <label for="privacy">
                <?php echo $lang['privacy']['question'] ?></label>
            </div>
          </div>
        </div>
      </div>

      <div id="privacy-modal" class="ui modal" style="max-width: 400px; width: 70%;">
        <div class="header">
          <?php echo $lang['privacy']['header'] ?>
        </div>
        <div class='content'>
          <p>
            <?php echo $lang['privacy']['content_event'] ?>
          </p>
        </div>
        <div class="actions">
          <div class="ui approve button">
            <?php echo $lang['privacy']['close'] ?>
          </div>
        </div>
      </div>
    </div>


    <div class="row">
      <!-- ReCaptcha from Google -->
      <div class="g-recaptcha" data-sitekey="6LeK3yMTAAAAAAg8UGoRC7i6a-FiPbwGsmHc02wH"
        data-callback="recaptchaCallback"></div>
    </div>

    <div class="row">
      <div class="column" id="submitButton">
        <button class="ui tiny button" type="submit" name="submit" id="submit" value="submit">
          <?php echo $lang['buttons']['submit'] ?>
        </button>
      </div>
    </div>
    </div>

    <!-- Form Validation -->
    <!-- TODO Define Validation -->
    <script>
    $('.ui.form').form({
      fields: {
        mail: 'email',
        privacy: 'checked'
      },
    });

    $('.ui.modal').modal();
    $('.privacyPopup').click(function() {
      $("#privacy-modal").modal('show');
    });

    // ReCaptcha
    function recaptchaCallback() {
      $('#submit').prop('disabled', false);
    }

    // Trigger Contact-Box Modal on the parent page
    $("#uzh-privacy-link").click(function() {
      var event = new CustomEvent("privacyModalEvent", {
        detail: "https://www.uzh.ch/de/privacy"
      });
      window.parent.document.dispatchEvent(event);
    });
    </script>
  </form>

  <?php
    } // end of else part
  ?>

</body>

</html>
