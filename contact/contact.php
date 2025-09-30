
<?php

handleEmailSending();


function handleEmailSending() {

    $name 	= htmlspecialchars($_POST['name']);
    $email 	= htmlspecialchars($_POST['email']);
    $txt 	= htmlspecialchars($_POST['msg']);
    $subject = htmlspecialchars($_POST['subject']);

    echo $email;
   
    // txt, name and email are required:
    // if (!(($txt && $txt !=="") && ($name && $name !=="") && ($email && $email !==""))) {
    //     die('Not enough data to send an email');
    // }

    // Prepare SMTP headers for mail sending
    
    $headers         = "MIME-Version: 1.0" . "\r\n";
    $headers        .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers        .= "From: {$email}" . "\r\n";

    // $headersClient   = "MIME-Version: 1.0" . "\r\n";
    // $headersClient  .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    // $headersClient  .= "From: admin@misterbit.co.il" . "\r\n";
    
    $msgToAdmin     = buildMsgToAdmin($name,$email,$subject ,$txt);
    // $msgToClient    = buildMsgToClient();

    //TODO PROD
    //SEND MESSAGE TO Admin
    mail( 'odedprivate@gmail.com', 'New inquiry from misterBit site' , $msgToAdmin, $headers );    
}
 
function buildMsgToAdmin($clientName, $clientEmail, $subject, $txt){
    // $file = file_get_contents('../email-templates/email.html');
    $msg = str_replace('{{NAME}}',$clientName,$msg);
    $msg = str_replace('{{EMAIL}}',$clientEmail,$msg);
    $msg = str_replace('{{TITLE}}',$subject,$msg);
    $msg = str_replace('{{MESSAGE}}',$txt,$msg);
    $date = getdate(date('U'));
    $msg = str_replace('{{DATE}}',$date['weekday']. ',' .$date['month']. ',' .$date['mday']. ',' .$date['year'],$msg);
        // echo $msg;
    return $msg;
}
?>

