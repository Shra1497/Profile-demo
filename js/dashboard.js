function Generate_table()
{       
   debugger;
  
   var from_date=document.getElementById("from_date").value;
   var To_date=document.getElementById("To_date").value;
   var c_id=document.getElementById("c_id").value;
  $.ajax
    ({
        type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
                Generate_table:'Generate_table',
				from_date:from_date,
				To_date:To_date,
				c_id:c_id
			 },
        success: function (response)
		{  
            debugger;
			location.reload();
			
            
		}   
    }); 

}
function add_transaction(transaction_details_id)
 {
	
    debugger;
    
$.ajax
     ({
         type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
              add_transaction:'add_transaction',
			  transaction_details_id:transaction_details_id
			  },
         success: function (response)
		 {  
            debugger;
		    location.href="transaction.php"
		
			
            
		 }   
     }); 
	


 }
function remove_transaction(transaction_details_id) {
    debugger;
	if(confirm("Are You Sure You want to stop?")){
    $.ajax
     ({
         type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
              remove_transaction:'remove_transaction',
			  transaction_details_id:transaction_details_id
			  },
         success: function (response)
		 {  
            debugger;
		    //location.href="transaction.php"
		     location.reload();
			
          }   
     }); 
}
}
function Generate_Excel()
{   debugger;

  var from_date=document.getElementById("from_date").value;
   var To_date=document.getElementById("To_date").value;
   var c_id=document.getElementById("c_id").value;

  $.ajax
    ({
        type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
                get_excel:'get_excel',
				from_date:from_date,
				To_date:To_date,
				c_id:c_id
			 },
        success: function (response)
		{  
            debugger;
			location.href="month_report_excel.php"
		}   
    }); 

}

function Collection_Excel()
{   debugger;

 var from_date=document.getElementById("from_date").value;
   var To_date=document.getElementById("To_date").value;

  $.ajax
    ({
        type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
                collection_Excel:'collection_Excel',
				from_date:from_date,
				To_date:To_date
			 },
        success: function (response)
		{  
            debugger;
			location.href="collection_report_excel.php"
		}   
    }); 

}