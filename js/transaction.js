$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#imgLoading").show();
    }).ajaxStop(function () {
        $("#imgLoading").hide();
    });
});
function save_trans()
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
	  var personal_mode = document.getElementById("personal_mode").value;
	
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
		
		if(document.getElementById("pan_no").value!=""){
			if(ValidatePAN()==1)
			{ 
			alert("Please enter valid pan no");
			openCity(event, 'personal_details',1);
			document.getElementById("pan_no").focus();
			return;
			}  
	    }else
		{
			alert("Please enter  pan no");
			openCity(event, 'personal_details',1);
			document.getElementById("pan_no").focus();
            return;
		}
		
		if(document.getElementById("first_name").value==""){
			alert("Please enter first name ");
			openCity(event, 'personal_details',1);
			document.getElementById("first_name").focus();
            return;
	    }
		
		if(document.getElementById("middle_name").value==""){
			alert("Please enter middle name");
			openCity(event, 'personal_details',1);
			document.getElementById("middle_name").focus();
            return;
	    }
		
		if(document.getElementById("last_name").value==""){
			alert("Please enter last name");
			openCity(event, 'personal_details',1);
			document.getElementById("last_name").focus();
            return;
	    }
		
		
	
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
			personal_mode:personal_mode
		
	        
        },
        success: function (response)
		{
            debugger;
             var transaction_details_id = document.getElementById("transaction_details_id").value;
			 var personal_details_id = response;
			// var personal_details_id = $('#p_name option[value ="' + personal_details_id + '"]').attr('id');
			 var rec_no =Number(document.getElementById("rec_no").value);
			 var collecter_by_id = document.getElementById("collecter_by_id").value;
			 var collecter_by_id = $('#collecter_name option[value ="' + collecter_by_id + '"]').attr('id');
			 var date = document.getElementById("date").value;
			 var amount = document.getElementById("amount").value;
			 var transaction_mode = document.getElementById("transaction_mode").value;
			 var head = document.getElementById("head").value;
		     var narration = document.getElementById("narration").value;
			 var card_no = Number(document.getElementById("card_no").value);
			 var digital_payment_ref = document.getElementById("digital_payment_ref").value;
			 var reason = document.getElementById("reason").value;
			 var description = document.getElementById("description").value;
			//var is_receurive = document.getElementById("is_receurive").value;
			 var frequency = Number(document.getElementById("frequency").value);
			 var next_date = document.getElementById("next_date").value;
			 var remark = document.getElementById("remark").value;
			 var ref_tra_id = Number(document.getElementById("ref_tra_id").value);
			 var tra_mode = document.getElementById("tra_mode").value;
			 
			 if(document.getElementById("is_receursive").checked){
					var is_receursive=1;
				}else{
					var is_receursive=0;
				}
		       
			   if(document.getElementById("date").value==""){
				alert("Please enter date");
				document.getElementById("date").focus();
				return;
				}
			 
			 if(document.getElementById("amount").value==""){
				alert("Please enter amount");
				document.getElementById("amount").focus();
				return;
				}
				
				if(document.getElementById("transaction_mode").value==""){
				alert("Please enter transaction mode");
				document.getElementById("transaction_mode").focus();
				return;
				}
			 
			$.ajax
			({
				type: 'post',
				url: 'dal/dal_transaction.php',
				data: {
					save_trans:'save_trans',
					transaction_details_id:transaction_details_id,
					personal_details_id:personal_details_id,
					rec_no : rec_no,
					collecter_by_id : collecter_by_id,
					date :date,
					amount :amount,
					transaction_mode:transaction_mode,
					head :head,
					narration :narration,
					card_no:card_no,
					digital_payment_ref:digital_payment_ref,
					reason:reason,
					description : description,
					is_receursive :is_receursive,
					frequency :frequency,
					next_date :next_date,
					remark :remark,
					ref_tra_id :ref_tra_id ,
					tra_mode:tra_mode
					
				},
				success: function (response)
				{
					debugger;
					if(response>0)
				   {    
			            if(tra_mode==2)
					    { 
				          alert("Record sucessfully updated .");
				        }
					   else
					    {
						  alert("Record sucessfully inserted .");
						}
					  location.reload();
					    //clear_session();
						location.href="transaction_list.php"
					}
					
				 }  
         
			});
				
		}  
         
    });
	
	
}
function enable_input(){
	
	debugger;
	
	
	if(document.getElementById("is_receursive").checked)
	{
		 
		 document.getElementById("frequency").disabled = false;
		 document.getElementById("next_date").disabled = false;
		 document.getElementById("remark").disabled = false;
		  return;
		 
		
	}else{
		
		document.getElementById("frequency").disabled = true;
		 document.getElementById("next_date").disabled = true;
		 document.getElementById("remark").disabled = true;
		  return;
	}
	
	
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
		
function ValidatePAN() {
	    debugger;
        var txtPANCard = document.getElementById("pan_no").value;
        var lblPANCard = document.getElementById("lblPANCard");
		lblPANCard.innerHTML="";
        var regex = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;
		if(txtPANCard!=""){
            if (!regex.test(txtPANCard)) {
			lblPANCard.innerHTML = "Invalid Pan Number!";
			return 1;
		 }
		}
        
   }	
		
		
function get_details(){ 
    debugger; 
    var mobile_no = document.getElementById("mobile_no").value;
	var pan_no=document.getElementById("pan_no").value;
	if(mobile_no!="" && pan_no!=""){
		  $.ajax
		({
			type: 'post',
			url: 'dal/dal_transaction.php',
			data:{
				   get_details:'get_details',
				   mobile_no:mobile_no,
				   pan_no:pan_no
			},
			success: function (response)
			{  
				
				debugger;
				if(response!=""){
				var result=response.split("#");
				document.getElementById("email").value=result[0];
				document.getElementById("first_name").value=result[1];
				document.getElementById("middle_name").value=result[2];
				document.getElementById("last_name").value=result[3];
				document.getElementById("address").value=result[4];
				document.getElementById("pincode").value=result[5];
				document.getElementById("state").value=result[6];
				document.getElementById("city").value=result[7];
				document.getElementById("occupation").value=result[8];
				document.getElementById("DOB").value=result[9];
				document.getElementById("tra_mode").value=2;
				//document.getElementById("personal_details_id").value=response; */
				//openCity(event, 'transaction_details',2);
				//document.getElementById("rec_no").focus();
				}
			}   
		});
    }
}
 

function cal_next_date(){
	debugger;
	var frequency = document.getElementById("frequency").value;
	var date = document.getElementById("date").value;
	if(frequency!="" && date!=""){
		$.ajax
        ({
            type: 'post',
            url: 'dal/dal_transaction.php',
            data: {
                cal_next_date:'cal_next_date',
				frequency:frequency,
				date:date,
            },
            success: function (response) {
				debugger;
				
					document.getElementById("next_date").value=response;
					
			}
		});			
	}
}

function delete_transaction(transaction_details_id)
{ 
    debugger;
if(confirm("Are You Sure You want to delete?")){
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
             transaction_delete:'transaction_delete',
			 transaction_details_id:transaction_details_id
			 },
        success: function (response)
		{  
            debugger;
			 if(response>0)
			 {
				  alert("Record sucessfully deleted .");
				  
			 }	  
            location.reload();
			}   
    }); 
}
			
}
function edit_transaction(transaction_details_id)		
{  
    debugger;
    
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
             edit_transaction:'edit_transaction',
			 transaction_details_id:transaction_details_id
			 },
        success: function (response)
		{  
            debugger;
		location.href="transaction.php"
		
			
            
		}   
    }); 

}
		
function clear_session()
{
	  debugger;
    
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
                get_clear:'get_clear',
			 },
        success: function (response)
		{  
            debugger;
			location.href="transaction.php"
            
		}   
    }); 

}

function check_pan(){ 
    debugger; 
    var pan_no=document.getElementById("pan_no").value;
	if(pan_no!=""){
		  $.ajax
		({
			type: 'post',
			url: 'dal/dal_transaction.php',
			data:{
				   check_pan:'check_pan',
				   pan_no:pan_no
			},
			success: function (response)
			{  
				
				debugger;
				if(response!=""){
				var result=response.split("#");
				document.getElementById("mobile_no").value=result[0];
				document.getElementById("email").value=result[1];
				document.getElementById("first_name").value=result[2];
				document.getElementById("middle_name").value=result[3];
				document.getElementById("last_name").value=result[4];
				document.getElementById("address").value=result[5];
				document.getElementById("pincode").value=result[6];
				document.getElementById("state").value=result[7];
				document.getElementById("city").value=result[8];
				document.getElementById("occupation").value=result[9];
				document.getElementById("DOB").value=result[10];
				document.getElementById("personal_details_id").value=result[11];
				document.getElementById("personal_mode").value=2;
	           
				
				}else{
				/* document.getElementById("email").value='';
				document.getElementById("first_name").value='';
				document.getElementById("middle_name").value='';
				document.getElementById("last_name").value='';
				document.getElementById("address").value='';
				document.getElementById("pincode").value='';
				document.getElementById("state").value='';
				document.getElementById("city").value='';
				document.getElementById("occupation").value='';
				document.getElementById("DOB").value=''; */
				document.getElementById("personal_details_id").value=0;
				document.getElementById("personal_mode").value=1;
	           }
			}   
		});
    }
}

function get_collected_name()
 {
	  debugger;
	 
	var rec_no = document.getElementById("rec_no").value;
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
               get_collected_name:'get_collected_name',
                rec_no:rec_no
			 },
        success: function (response)
		{  
            debugger;
			check_record();
			
			//document.getElementById("customer_list").innerHTML=response;
			document.getElementById("collecter_by_id").value=response;
			//document.getElementById("date").focus();
			if(response==""){
				 document.getElementById("collecter_by_id").focus();
			 }
			 else{
				 document.getElementById("date").focus();
			 }	
			 

		}   
    }); 
	  
	 
}
function change_mode(){
	debugger;
	var amount = document.getElementById("amount").value;
	var transaction_mode = document.getElementById("transaction_mode").value;
	if(amount > '2000' && transaction_mode == "Cash")
	{
	  alert("Please select mode other than cash");
	  document.getElementById("transaction_mode").focus();
	  return;
	}
	  
}	
	
function pan_request(){
	var pan_no=document.getElementById("pan_no").value;
	var amount = document.getElementById("amount").value;

      if(amount > 5000)
	{
	  alert("Please Enter Pan no");
	  openCity(event, 'personal_details',1);
	  document.getElementById("pan_no").focus();
	  return;
	}else{
	   if(confirm("pan no will use in future,you want to enter?")){
		openCity(event, 'personal_details',1);
	    document.getElementById("pan_no").focus();
	   }	
		
		
	}
}	

function check_record()//from line 180 in report.php,onchange function
{
    debugger;
  var rec_no =document.getElementById("rec_no").value;
   var collecter_by_id =document.getElementById("collecter_by_id").value;
   var collecter_by_id = $('#collecter_name option[value ="' + collecter_by_id + '"]').attr('id');
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_transaction.php',
        data: {
              check_record:'check_record',
			   rec_no: rec_no,
			   collecter_by_id:collecter_by_id
			  
			 },
        success: function (response){  
           debugger;
		   if(response==1){ 
	           alert("Record exist for this Rec No,Please enter another Rec No"); 
               document.getElementById("rec_no").value = "";
			   document.getElementById("collecter_by_id").value="";	
			   document.getElementById("rec_no").focus();
              		   
		   }  
             		   
	   }   
    }); 
 
}