<?php
session_start();
?>
<!DOCTYPE html>
<html>
<head>
	<title>Please Wait...</title>
</head>
<body style="background-color: grey;">

<?php
$server = "localhost";
$username = "root";
$password = "";
$file = "epinec";

$db_conn = mysqli_connect($server,$username,$password,$file);


if (isset($_POST["btn"])) {
	$firstname = $_POST["firstname"];
	$lastname = $_POST["lastname"];
	$email = $_POST["email"];
	$phone = $_POST["phone"];
	$company_name = $_POST["companyname"];
	$interest = $_POST["text"];
	$message = $_POST["message"];

	$load_client_data = "INSERT INTO `clients`(`first_name`, `last_name`, `email`, `phone`, `company_name`, `interest`, `message`) VALUES ('$firstname','$lastname','$email','$phone','$company_name','$interest','$message')";

	if (mysqli_query($db_conn,$load_client_data)) {
		echo "<script type='text/javascript'>alert('Message Sent Successfully!');
		document.location='contact.html'</script>";

	} else{
		echo "<script type='text/javascript'>alert('Message Did not Sent!');
		document.location='contact.html'</script>";
		}
}
mysqli_close($db_conn);
?>
</body>
</html>