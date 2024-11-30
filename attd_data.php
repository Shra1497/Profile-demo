<html>
<head>
	<?php
	   include './header.php';
	   require "dal/load_data.php";
	?>
    <style>
		  .w3-input{padding:2px;}    
		  div.dataTables_wrapper {
			margin: 0 auto;
		  }
		  div.container {
			width: 80%;
		  }
		  .pad2x{padding:2px;}
		  
    </style>

    <script type="text/javascript">
		$(document).ready(function() {
			$(document).ajaxStart(function () {
                    debugger;
                    $("#imgLoading").show();
                }).ajaxStop(function () {
                    debugger;
                    $("#imgLoading").hide();
                });
		$.ajax
                ({
                  type: 'post',
                  url: 'dal/dal_attd_data.php',
                  data: {
                    attd_list: 'attd_list'
                  }, success: function (response) {
					  debugger
                    $("#filldata").append(response);
                  }
                });
				$(document).ajaxStart(function () {
				  $("#imgLoading").show();
				}).ajaxStop(function () {
				  $("#imgLoading").hide();
					var table =$('#tbl_attendancedetails').DataTable({
					destroy: true,
					scrollX: true,
					scrollCollapse: true,
					paging: true,
				});	
				
    // Setup - add a text input to each footer cell
    $('#tbl_attendancedetails thead tr').clone(true).appendTo( '#tbl_attendancedetails thead' );
    $('#tbl_attendancedetails thead tr:eq(1) th').each( function (i) {
        var title = $(this).text();
        $(this).html( '<input type="text" placeholder="Search '+title+'" />' );
 
        $( 'input', this ).on( 'keyup change', function () {
            if ( table.column(i).search() !== this.value ) {
                table
                    .column(i)
                    .search( this.value )
                    .draw();
            }
        } );
    } );
				});
    });
    </script>
</head>
<body>
<?php
include 'menu.php';
?>
	<div class="w3-container">
		<h3 class="w3-border-bottom w3-border-black" style="width:100%;" id="page_header"><b>Attendance Details</b><label class=" w3-text-blue w3-right" id="name_header"> <?php if(isset($_SESSION['username']) && $_SESSION['username']!=''){ echo $_SESSION['username'];}?></label></h3>		
		<br>
		<div id="filldata"></div>
	</div> 
	 
</body>
</html>
