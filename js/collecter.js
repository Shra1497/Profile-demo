$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#imgLoading").show();
    }).ajaxStop(function () {
        $("#imgLoading").hide();
    });
});
function save_collecter_detail()
{
	debugger;
	var collecter_by_id=document.getElementById("collecter_by_id").value;
	var collecter_name=document.getElementById("collecter_name").value;
	var mobile_no = document.getElementById("mobile_no").value;
	var mode = document.getElementById("mode").value;
	 
	 if(document.getElementById("collecter_name").value==""){
			alert("Please enter collecter name");
		    document.getElementById("collecter_name").focus();
            return;
	    }
	 
	 
	 if(document.getElementById("mobile_no").value!=""){
           if(Validatemobile()==1)
			{ 
			alert("Please enter valid mobile no");
			openCity(event, 'personal_details',1);
			document.getElementById("mobile_no").focus();
            return;
          }
	    }else
		{
			alert("Please enter  mobile no");
			openCity(event, 'personal_details',1);
			document.getElementById("mobile_no").focus();
            return;
		}
	
	$.ajax
    ({
      
		type: 'post',
        url: 'dal/dal_collecter.php',
        data: {
             save_collecter_detail:'save_collecter_detail',
			 collecter_by_id:collecter_by_id,
			 collecter_name:collecter_name,
			 mobile_no:mobile_no,
			 mode:mode
			 },
        success: function (response)
		{  
            debugger;
			if(response>0)
		   {    
	          if(mode==2)
			   { alert("Record sucessfully updated.");}
		       else
			   {alert("Record sucessfully inserted.");}
			
		   }
			
			 location.reload();
			 clear_session();
          
		}   
    }); 
	
}
function Validatemobile(){
	debugger;
var contact_no = document.getElementById("mobile_no").value;
  var lblError1 = document.getElementById("lblError1");
  lblError1.innerHTML = "";
  var expr = /^((\+91[\-\s]?)?[0]?(91)?[789]\d{9})$/;
  if(contact_no!=""){
            if (!expr.test(contact_no)) {
        lblError1.innerHTML = "Invalid Mobile Number!";
        return 1;
     }
    }
}	
	
function edit_collecter_detail(collecter_by_id)
{  
    debugger;
    
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_collecter.php',
        data: {
             edit_collecter_detail:'edit_collecter_detail',
			 collecter_by_id:collecter_by_id
			 },
        success: function (response)
		{  
            debugger;
			location.href="collecter_by.php"
            
		}   
    }); 

}
function delete_collecter_detail(collecter_by_id)
{
	debugger;
	if(confirm("Are You Sure You want to delete?")){
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_collecter.php',
        data: {
             delete_collecter_detail:'delete_collecter_detail',
			 collecter_by_id:collecter_by_id
			 },
        success: function (response)
		{  
            debugger;
			 if(response>0)
			 {
				  alert("Record deleted");
				  
			 }	  
            location.reload();
			}   
    }); 

	}			
}
function clear_session()
{
	  debugger;
    
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_collecter.php',
        data: {
                get_clear:'get_clear',
			 },
        success: function (response)
		{  
            debugger;
			location.href="collecter_by.php"
            
		}   
    }); 

}
/* function check_no()//from line 180 in report.php,onchange function
{
    debugger;
    var mobile_no = document.getElementById("mobile_no").value;
 
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_collecter.php',
        data: {
              check_time:'check_time',
			   mobile_no: mobile_no,
			   
			 },
        success: function (response){  
           debugger;
		   if(response==1){ 
	           alert("record exist for this time"); 
               document.getElementById("mobile_no").value = "";		   
		   }   
	   }   
    }); 

} */