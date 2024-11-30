<!DOCTYPE html>
<html>
<head>
   <?php
        include 'header.php';
        require 'dal/load_data.php';
    ?>
   <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.0/jquery.min.js"></script>
	<style>
    #gif {
        position: absolute;
        top: 50%;
        left: 50%;
        margin: -50px 0px 0px -50px;
    }
	</style>
</head>
<body>
<?php
    include 'menu.php';
  ?>
	<div class="w3-container">
<div id='imgLoading' class="w3-overlay w3-text-aqua"><i id="gif" class="fa fa-spinner w3-spin"
            style="font-size:64px"></i></div>
<h3 class="w3-border-bottom w3-border-black" style="width:100%;" id="page_header"><b>Upload DAT file</b><label class=" w3-text-blue w3-right" id="name_header"><?php if(isset($_SESSION['username']) && $_SESSION['username']!=''){ echo $_SESSION['username'];}?></label></h3>		
<form id="dat_form" action="dat_file_reading.php" method="post" enctype="multipart/form-data">
<label></label>
<input type="file" class="w3-padding-small w3-border w3-third " name="dat_file" required>
&nbsp; &nbsp;<button type="submit" class="w3-button w3-teal">Upload</button>
</form>
</div>
</body>
<script type="text/javascript">
 $("#dat_form").on('submit', (function (e) {
        e.preventDefault();
		$("#message").empty();
        $('#imgLoading').show();
        debugger;
        var formdata = new FormData(this);
        save_records(formdata);
    }));
function save_records(formdata){
	$.ajax({
        url: "dat_file_reading.php",
        type: "POST", 
        data: formdata, 
        contentType: false,
        cache: false, 
        processData: false,
        success: function (response)
        {
			 debugger;
			if(response==1){
				alert("All records saved successfully");
				$('#imgLoading').hide();
			}else if(response!=""){
				var result = response.split('#');
				alert("Number of records in file: "+result[0]+" Successful: "+result[1]+" Unsuccessful: "+ result[2]);
				$('#imgLoading').hide();
			}
			//location.reload();
        }
    });
}
</script>
</html>