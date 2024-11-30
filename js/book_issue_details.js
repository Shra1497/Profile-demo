$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#imgLoading").show();
    }).ajaxStop(function () {
        $("#imgLoading").hide();
    });
});
function save_book_detail()
{
	debugger;
	var book_issue_details_id=document.getElementById("book_issue_details_id").value;
	var c_list=document.getElementById("c_list").value;
	var book = document.getElementById("book").value;
	var rec_no_from = document.getElementById("rec_no_from").value;
	var rec_no_to = document.getElementById("rec_no_to").value;
	var mode = document.getElementById("mode").value;
	
	 if(c_list=="")
	{
		 alert("please select collecter name");
		 document.getElementById("c_list").focus();
		  return;
	}
	 
	 if(document.getElementById("book").value==""){
			alert("Please enter book no.");
		    document.getElementById("book").focus();
            return;
	    }
	 
	 if(document.getElementById("rec_no_from").value==""){
			alert("Please enter rec no from");
		    document.getElementById("rec_no_from").focus();
            return;
	    }
		
		if(document.getElementById("rec_no_to").value==""){
			alert("Please enter rec no to");
		    document.getElementById("rec_no_to").focus();
            return;
	    }
	
	$.ajax
    ({
      
		type: 'post',
        url: 'dal/dal_book_issue_detail.php',
        data: {
             save_book_detail:'save_book_detail',
			 book_issue_details_id:book_issue_details_id,
			 c_list:c_list,
			 book:book,
			 rec_no_from:rec_no_from,
			 rec_no_to:rec_no_to,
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
			  //location.reload();
			    //location.href="project_list.php"
			   
		   }
			
			 location.reload();
			 clear_session();
          
		}   
    }); 
	
}
function edit_book_detail(book_issue_details_id)
{  
    debugger;
    
$.ajax
    ({
        type: 'post',
        url: 'dal/dal_book_issue_detail.php',
        data: {
             edit_book_detail:'edit_book_detail',
			 book_issue_details_id:book_issue_details_id
			 },
        success: function (response)
		{  
            debugger;
			location.href="book_issue_details.php"
            
		}   
    }); 

}
function delete_book_detail(book_issue_details_id)
{
	debugger;
	if(confirm("Are You Sure You want to delete?")){
	$.ajax
    ({
        type: 'post',
        url: 'dal/dal_book_issue_detail.php',
        data: {
             delete_book_detail:'delete_book_detail',
			 book_issue_details_id:book_issue_details_id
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
        url: 'dal/dal_book_issue_detail.php',
        data: {
                get_clear:'get_clear',
			 },
        success: function (response)
		{  
            debugger;
			location.href="book_issue_details.php"
            
		}   
    }); 

}
