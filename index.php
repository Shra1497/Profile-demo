<!DOCTYPE html>
<html lang="en">

<head>
	<style>
    #gif {
        position: absolute;
        top: 50%;
        left: 50%;
        margin: -50px 0px 0px -50px;
    }
	</style>
<link rel="stylesheet" href="css/login_page.css">
<script type="text/javascript" src="http://ajax.googleapis.com/ajax/libs/jquery/2.2.0/jquery.min.js"></script>
    <script type="text/javascript">
	$(document).ready(function() {
			$(document).ajaxStart(function () {
                    debugger;
                    $("#imgLoading").show();
                }).ajaxStop(function () {
                    debugger;
                    $("#imgLoading").hide();
                });
	});
	function login() {
		debugger;
		var username = document.getElementById('username').value.toUpperCase();
        var password = document.getElementById('password').value;
		if (username == "") {
			alert("Please provide user name");
			document.getElementById("username").focus();
			return;
		}
		if (password == ""){
			alert('Please provide password');
            document.getElementById('password').focus();
			return;
        }    
        $.ajax
		({
            type: 'post',
			url: 'dal/dal_usersetting.php',
            data: {
				login:'login',
                username:username,
				password:password,
			},
            success: function (response) {                                 
                debugger;
				if (response == 'incorrect') {
					alert("Please provide valid user name and password");
				} else if(response==1){
					document.location.href = "dashboard.php";
                }else{
					alert("Something went wrong. Please contact administrator")
				}
			}
        })
	}
	function open_reset_div(type){
		debugger;
		document.getElementById("header").innerHTML="";
		if(type==1){
			document.getElementById("header").innerHTML="RESET PASSWORD";
			document.getElementById("login_div").style.display='none';
			document.getElementById("reset_div").style.display='block';
			document.getElementById("rusername").focus();
		}else{
			document.getElementById("header").innerHTML="lOGIN";
			document.getElementById("login_div").style.display='block';
			document.getElementById("username").focus();
			document.getElementById("reset_div").style.display='none';
		}
	}
	function reset_password() {
		debugger;
		var username = document.getElementById('rusername').value;
        var password = document.getElementById('rpassword').value;
		var c_password = document.getElementById('c_password').value;
		if (username == "") {
			alert("Please provide user name");
			document.getElementById("rusername").focus();
			return;
		}
		if (password != ""){
			if(c_password!='' && password!=c_password){
				alert('Password and confirm password must be same');
				document.getElementById('c_password').focus();
				return;
			}
        }else{
			alert('Please provide password');
			document.getElementById('rpassword').focus();
			return;
		}			
        $.ajax
		({
            type: 'post',
			url: 'dal/dal_usersetting.php',
            data: {
				reset_password:'reset_password',
                password:password,
				username:username
			},
            success: function (response) {                                 
                debugger;
				if(response==1){
					document.getElementById("login_div").style.display='block';
					document.getElementById("reset_div").style.display='none';
				}else if(response==2){
					alert("User Not present.")
					document.getElementById("rusername").focus();
					return
				}
			}
        })
	}
    </script>
 
</head>
<body>
<?php
require_once 'dal/load_data.php';
?>
<div class="box">
    <p id="header">LOGIN</p>
    <form>
	<div id='imgLoading' class="w3-overlay w3-text-aqua"><i id="gif" class="fa fa-spinner w3-spin" style="font-size:64px"></i></div>
	<div id="login_div">
        <div class="inputbox">
			<input type="text" id="username" name="username" required onkeyup="this.setAttribute('value',this.value);" value="" autofocus>
			<label for="">UserName</label>
        </div>
        <div class="inputbox">
            <input type="password" id="password" name="password" required onkeyup="this.setAttribute('value',this.value);" value="">
            <label for="">Password</label>
        </div>
		<div class="w3-right">
			<a href="#" onclick="open_reset_div(1)">Reset Password</a>
			<button type="button" class="sign_in w3-theme-d5" onclick="login()">sign-In</button>
		</div>
	</div>
	<div id="reset_div" style="display:none;">
		<div class="inputbox">
			<input type="text" id="rusername" name="rusername" required onkeyup="this.setAttribute('value',this.value);" value="" autofocus>
			<label for="">UserName</label>
        </div>
		 <div class="inputbox">
			<input type="password" id="rpassword" name="rpassword" required onkeyup="this.setAttribute('value',this.value);" value="">
			<label for="">Password</label>
        </div>
        <div class="inputbox">
            <input type="password" id="c_password" name="c_password" required onkeyup="this.setAttribute('value',this.value);" value="">
            <label for="">Confirm Password</label>
        </div>
		<div class="w3-right">
			<a href="#" onclick="open_reset_div(0)">back to login</a>
			<button type="button" class="sign_in w3-theme-d5" onclick="reset_password()">Submit</button>
		</div>
	</div>
    </form>

</body>

</html>