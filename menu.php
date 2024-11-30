<?php
//$user_id = $_SESSION['user_id'];
 $serverdate = date('m/d/y');
 $today = date("Y-m-d", strtotime($serverdate));
 if($_SESSION['user_id']==""){
   echo "<script>alert('Session Expired... Please log in again...')</script>";
   echo "<script>location.href = 'index.php'</script>";
} 
?>
<div class="w3-top ">
  <div class="w3-bar w3-khaki w3-card">
    <a class="w3-bar-item w3-button w3-padding-large  w3-hide-large w3-hide-medium w3-right" href="javascript:void(0)" onclick="myFunction()" title="Toggle Navigation Menu"><i class="fa fa-bars"></i></a>
    <a href="#" class="w3-bar-item w3-button w3-padding w3-xlarge"><b>Attendance </b></a>
    <a href="index.php" class="w3-bar-item w3-large w3-right w3-hide-small w3-hide-medium" style="padding-top:1%"><i class="fa fa-sign-out"></i></a>
	<a href="#" onclick="open_modal('<?php echo $_SESSION['user_id'];?>')" class="w3-bar-item w3-large w3-right w3-hide-small w3-hide-medium" style="padding-top:1%"><i class="fa fa-user"></i></a>
   <a href="dashboard.php" title="Dashboard" class="w3-bar-item w3-button w3-hide-small w3-hover-white"><i class="fa fa-tachometer w3-xlarge"></i></a>
   <a href="upload_file.php" title="Upload" class="w3-bar-item w3-button w3-hide-small w3-hover-white"><i class="fa fa-upload w3-xlarge"></i></a>
   <a href="attd_data.php" title="Profile Summary" class="w3-bar-item w3-button w3-hide-small w3-hover-white" ><i class="fa fa-eye w3-xlarge"></i></a>
</div>

<div id="navDemo" class="w3-bar-block w3-black w3-hide w3-hide-large w3-hide-medium  w3-top" style="margin-top:46px">
  <a href="dashboard.php" title="Dashboard" class="w3-bar-item w3-button w3-padding-large"><i class="fa fa-tachometer w3-xlarge w3-padding-small"></i>Dashboard</a>
  <a href="upload_file.php" title="Upload" class="w3-bar-item w3-button w3-padding-large "><i class="fa fa-upload w3-xlarge w3-padding-small"></i>Upload DAT File</a>
  <a href="attd_data.php" title="Show Profile data" class="w3-bar-item w3-button w3-padding-large " ><i class="fa fa-eye w3-xlarge w3-padding-small"></i>Profile Sumary</a>
  <a href="#" class="w3-bar-item w3-button w3-padding-large w3-hide">MERCH</a>
 <a href="index.php" class="w3-bar-item w3-button w3-padding-large" title="Logout"><i class="fa fa-sign-out w3-xlarge w3-padding-small" ></i></a>
 
</div>
<div id="id01" class="w3-modal">
  
</div>

<script>
    // Used to toggle the menu on small screens when clicking on the menu button
function myFunction() {
  var x = document.getElementById("navDemo");
  if (x.className.indexOf("w3-show") == -1) {
    x.className += " w3-show";
  } else { 
    x.className = x.className.replace(" w3-show", "");
  }
}

function open_modal(user_id){
	debugger;
	$.ajax
		({
            type: 'post',
			url: 'dal/dal_usersetting.php',
            data: {
				open_modal:'open_modal',
				user_id:user_id
			},
            success: function (response) {                                 
                debugger;
				document.getElementById("id01").style.display="block";
				document.getElementById("id01").innerHTML=response;
			}
		});
}
</script>