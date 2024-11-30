$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#imgLoading").show();
    }).ajaxStop(function () {
        $("#imgLoading").hide();
    });
});
function save_transactions()
{
	  debugger;
	  var personal_details_id = document.getElementById("personal_details_id").value;
	  var mobile_no = document.getElementById("mobile_no").value;
	  var pan_no=document.getElementById("pan_no").value;
	  var email = document.getElementById("email").value ;
	  var first_name = document.getElementById("first_name").value;
	  var middle_name = document.getElementById("middle_name").value;
	  var last_name = document.getElementById("last_name").value;
	  var address = document.getElementById("address").value;
	  var pincode= document.getElementById("pincode").value;
	  var state= document.getElementById("state").value;
	  var city= document.getElementById("city").value;
	  var occupation =document.getElementById("occupation").value;
	  var DOB =document.getElementById("DOB").value;
	  var mode = document.getElementById("mode").value;
	  
	
	/* if(document.getElementById("first_name").value==""){
			alert("Please enter first name");
			document.getElementById("first_name").focus();
            return;
	    }
		
		if(document.getElementById("middle_name").value==""){
			alert("Please enter middle name");
			document.getElementById("middle_name").focus();
            return;
	    }
		
		if(document.getElementById("last_name").value==""){
			alert("Please enter last name");
			document.getElementById("last_name").focus();
            return;
	    }
		
        if(document.getElementById("mobile_no").value==""){
			alert("Please enter mobile no");
			document.getElementById("mobile_no").focus();
            return;
	    }
		if(document.getElementById("pan_no").value==""){
			alert("Please enter pan no");
			document.getElementById("pan_no").focus();
            return;
	    } */
		
		
		
	
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
			save_transactions:'save_tranactions',
			personal_details_id:personal_details_id,
		    mobile_no : mobile_no,
			pan_no : pan_no,
		    email :email,
	        first_name :first_name,
			middle_name:middle_name,
	        last_name :last_name,
	        address :address,
	        pincode:pincode,
	        state:state,
	        city:city,
	        occupation : occupation,
	        DOB :DOB,
			mode:mode
	        
        },
        success: function (response)
		{
            debugger;
          if(response>0)
		   {    
	   
		      
			   alert("record inserted sucessfully");
			  
			    
			   
		   }
		   
		
			location.reload();
				
		 }  
         
    });
}
	
	
	
