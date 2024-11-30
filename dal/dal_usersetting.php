<?php
require_once 'load_data.php';
session_start();
date_default_timezone_set("Asia/Calcutta");
include 'db.php';

if (isset($_POST['login'])) {
 $login = get_data("user_id,role,name", "tbl_user where user_name='" . $_POST['username'] . "' and password='" . $_POST['password'] . "'");
  if (isset($login)) {
    while ($row = mysqli_fetch_array($login)) {
      $_SESSION['user_id'] = $row['user_id'];
      $_SESSION['username'] = $row['name'];
      $_SESSION['role_id'] = $row['role'];
    }
	echo "1";
  } else {
    echo "incorrect";
  }
}


if(isset($_POST['reset_password'])) {
   $check_user = get_data("user_id", "tbl_user where user_name='" . $_POST['username'] . "'");
	if (isset($check_user)) {
		while ($row = mysqli_fetch_array($check_user)) {
			mysqli_query($con,"update tbl_user set password='".$_POST['password']."' where user_id=".$row['user_id']);
		}
		echo '1';
	}else{
		echo '2';
	}
}

if(isset($_POST['open_modal'])) {
   $check_user = get_data("*", "tbl_user where user_id='" . $_POST['user_id'] . "'");
	if (isset($check_user)) {
		while ($row = mysqli_fetch_array($check_user)) {
			$ad_class='';
			$user_class='';
			if($row['role']==1){
				$ad_class='selected';
			}
			if($row['role']==2){
				$user_class='selected';
			}
			echo '<div class="w3-modal-content">

    <header class="w3-container w3-teal">
      <span onclick="update_data(1)"
      class="w3-button w3-display-topright">&times;</span>
      <h2>Update Information</h2>
    </header>

    <div class="w3-container">
      <div class="w3-row-padding w3-margin-top">
		<div class="w3-col l3">
			<label>Name</label>
			<input class="w3-hide" id="user_id" value="'.$row['user_id'].'">
			<input class="w3-input w3-border w3-round" id="name" value="'.$row['name'].'">
		</div>
		<div class="w3-col l3">
			<label>User name</label>
			<input class="w3-input w3-border w3-round" id="user_name" value="'.$row['user_name'].'">
		</div>
		<div class="w3-col l5">
			<label>Email</label>
			<input class="w3-input w3-border w3-round" id="email" value="'.$row['email'].'">
		</div>
	  </div>
	  <div class="w3-row-padding w3-margin-top">
		<div class="w3-col l3">
			<label>Contact</label>
			<input class="w3-input w3-border w3-round" id="contact" value="'.$row['contact'].'">
		</div>
		<div class="w3-col l5">
			<label>Role</label>
			<select class="w3-input w3-border w3-round" id="role">
			<option value="1" '.$ad_class.'>Admin</option>
			<option value="2" '.$user_class.'>User</option>
			</select>
		</div>
	  </div>
    </div>

    <footer class="w3-container w3-teal">
      <button class="w3-btn w3-orange w3-round w3-right" onclick="update_data(0)">Update</button>
    </footer>

  </div>';
		}
	}
}

if(isset($_POST['update'])){
	mysqli_query($con,"update tbl_user set name='".$_POST['name']."' where user_id=".$_SESSION['user_id']);
	mysqli_query($con,"update tbl_user set user_name='".$_POST['user_name']."' where user_id=".$_SESSION['user_id']);
	mysqli_query($con,"update tbl_user set email='".$_POST['email']."' where user_id=".$_SESSION['user_id']);
	mysqli_query($con,"update tbl_user set contact='".$_POST['contact']."' where user_id=".$_SESSION['user_id']);
	mysqli_query($con,"update tbl_user set role='".$_POST['role']."' where user_id=".$_SESSION['user_id']);
	$_SESSION['username']=$_POST['name'];
	
}

?>