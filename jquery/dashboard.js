$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#imgLoading").show();
    }).ajaxStop(function () {
        $("#imgLoading").hide();
    });
});

$(document).ready(function (e) {
    debugger;
    $("#add_doc_form").on('submit', (function (e) {
        e.preventDefault();
        $("#message").empty();
        $('#loading').show();
        debugger;
        var formdata = new FormData(this);
        add_document(formdata);
    }));
	$(function () {
        debugger;
        $("#add_doc_file").change(function () {
            debugger;
            $("#message").empty();
            var file = this.files[0];
            var imagefile = file.type;
            var match = ["image/jpeg", "image/png", "image/jpg","application/pdf"];
            if (!((imagefile == match[0]) || (imagefile == match[1]) || (imagefile == match[2]) || (imagefile == match[3]))) {
				//document.getElementById("upload_btn").disabled = true;
				//document.getElementById("prev_link").style.display = "none";
                alert("Please Select A valid File.. \nNote : Only jpeg,jpg, png and pdf file types allowed");
				document.getElementById('add_doc_file').value = '';
				return;	
            } else {
				var f_size = Math.round(this.files[0].size/1000000) + 'MB';  
				var mx_size = document.getElementById("max_file_size").value
				if(mx_size!=""){
					if(f_size>mx_size){
						//document.getElementById("upload_btn").disabled = true;
						//document.getElementById("prev_link").style.display = "none";
						alert("Please upload file less than or equal to "+ mx_size+" MB.");
						document.getElementById('add_doc_file').value = '';
						return;
						
					}
				}
            }
        });
    });
});

function add_document(formdata) {
    debugger;
	
    var doc_upload_id = document.getElementById("doc_upload_id").value;
    var com_id = document.getElementById("profile").value;
    var doc_name = document.getElementById("add_doc_name").value;
    var doc_type_id = document.getElementById("doc_type").value;
	var doc_type = document.getElementById("doc_type");
   	var doc_type_id = doc_type.options[doc_type.selectedIndex].getAttribute('value');;
	var doc_type_name = doc_type.options[doc_type.selectedIndex].getAttribute('data-type');;
	//var doc_type_id = document.getElementById("doc_type").value;
    var doc_details = document.getElementById("doc_details").value;
	if(document.getElementById("is_reminder").checked){
		var is_reminder =1;
		var schedule_date = document.getElementById("schedule_date").value;
		var priory_day = document.getElementById("priory_day").value;
		var rem_details = document.getElementById("rem_details").value;
		if(schedule_date==""){
			alert("Please select schedule date");
			document.getElementById("schedule_date").focus();
			return;
		}
		if(priory_day==""){
			alert("Please Enter prior days");
			document.getElementById("priory_day").focus();
			return;
		}
		
	}else{
		var is_reminder =0
		var schedule_date = '1900-01-01';
		var priory_day = 0;	
		var rem_details = ' ';
	}
    var mode = document.getElementById("mode").value;
	if(com_id==""){
		alert("Please select profile from the list"); 
		document.getElementById("profile").focus();
		return;
	}
	if(doc_name==""){
		alert("Please enter document name");
		document.getElementById("doc_name").focus();
		return;
	}
	if(doc_type_id==""){
		alert("Please select document type from the list");
		document.getElementById("doc_type").focus();
		return;
	}
    $.ajax({
        type: 'post',
        url: 'dal/dal_dashboard.php',
        data: {
            add_document: 'add_document',
			doc_upload_id:doc_upload_id,
			com_id:com_id,
			doc_name:doc_name,
			doc_type_id:doc_type_id,
			doc_details:doc_details,
			is_reminder:is_reminder,
			schedule_date:schedule_date,
			priory_day:priory_day,
			rem_details:rem_details,
			mode:mode,
            
        },
        success: function (response) {
            debugger;
            if (response > 0) {
				formdata.append('type_name',doc_type_name);
                $.ajax({
                    async: false,
                    url: "dal/add_doc.php", 
                    type: "POST", 
                    data:formdata,
                    contentType: false,
                    cache: false, 
                    processData: false,
                    success: function (stuff)
                    {
                        debugger;
						location.href="dashboard.php";
                    }
                });
            }
        }
    });
}

function validate_schedule_date(){
	var schedule_date = document.getElementById("schedule_date").value;
	var today= document.getElementById("today").value;
	if(schedule_date < today){
		alert("Schedule date must be greater than todays");
		document.getElementById("schedule_date").value="";
		document.getElementById("schedule_date").focus();
		return;
	}
}

function get_scheduler(){
	debugger;
	if(document.getElementById("is_reminder").checked){
		document.getElementById("schedule_date_div").style.display="block";
	    document.getElementById("priory_day_div").style.display="block";
		document.getElementById("reminder_details_div").style.display="block";
	}else{
		document.getElementById("schedule_date_div").style.display="none";
	    document.getElementById("priory_day_div").style.display="none";
		document.getElementById("reminder_details_div").style.display="none";
	}
}

function get_doc_info(doc_upload_id,file,parameter,div_side,pageno){
	debugger;
	if(pageno==0){
		if(div_side==1){
			document.getElementById("recently_upload_file").style.display="none";
			document.getElementById("update_doc_preview").style.display="block";
			document.getElementById("delete_file").style.display="none";
		}else{
			document.getElementById("recently_upload_file").style.display="none";
			document.getElementById("update_doc_preview").style.display="block";
			document.getElementById("delete_file").style.display="block";
			document.getElementById("recently_upload_file").style.display="none";
			document.getElementById("list_doc_div").style.display="none";
		}
	}
	if(parameter==1){
		if(file.type == "application/pdf"){
			//alert("selected file is of pdf type");
			var fileReader = new FileReader();  
			fileReader.onload = function() {
			debugger;
			var pdfData = new Uint8Array(this.result);
			document.getElementById("preview_div").style.display="block";
			$("#preview_div").empty();
			//$("#preview_div_1").empty();
			document.getElementById("edit_doc_src").style.display="none";
			pdfjsLib.GlobalWorkerOptions.workerSrc ='plugins/pdf.worker.js';
			var currPage = 1;
			var numPages = 0;
			var thePDF = null;
			var loadingTask = pdfjsLib.getDocument({data: pdfData});
			loadingTask.promise.then(function(pdf) {
				thePDF = pdf;
				numPages = pdf.numPages;
				pdf.getPage( 1 ).then( handlePages );
		
			});
			function handlePages(page)
			{
				var scale = 0.90;
				var viewport = page.getViewport({ scale: scale, });
				var canvas = document.createElement( "canvas" );
				canvas.style.display = "block";
				var context = canvas.getContext('2d');
				context.textAlign = "center";
				canvas.height = viewport.height;
				canvas.width = viewport.width;;
				page.render({canvasContext: context, viewport: viewport});
				debugger;
				
					document.getElementById("preview_div").appendChild(canvas); 
				
				currPage++;
				if ( thePDF !== null && currPage <= numPages )
				{
					thePDF.getPage( currPage ).then( handlePages );
				}
			}
		};
		  fileReader.readAsArrayBuffer(file);
		}else if(file.type == "image/jpeg" || file.type == "image/jpg" || file.type == "image/png"){
			//alert("selected file is of image type");
			debugger;
			if (FileReader && file) {
				debugger;
				var fr = new FileReader();
				var extension = file.name.split('.').pop().toLowerCase(); 
				fr.onload = function (e) {
				
					document.getElementById("edit_doc_src").style.display="block";
					document.getElementById("preview_div").style.display="none";
					document.getElementById("edit_doc_src").innerHTML="";
					document.getElementById("edit_doc_src").src=fr.result;
				
				}
				fr.onloadend = function(e){
					console.debug("Load End");
				}
				fr.readAsDataURL(file);
			}   
		}
	}else {
		if(pageno==0){
			document.getElementById("edit_doc_id").value = doc_upload_id;
			document.getElementById("edit_file_path").value = file;
		}
		var ext = file.split('.');
		if(ext[1]=="jpg" || ext[1]=="png"){
			
					document.getElementById("edit_doc_src").style.display="block";
					document.getElementById("preview_div").style.display="none";
					document.getElementById("edit_doc_src").src=file;
				
			
		}else if(ext[1]=="pdf"){
			
					document.getElementById("preview_div").style.display="block";
			
			
			$("#preview_div").empty();
			//$("#preview_div_1").empty();
			document.getElementById("edit_doc_src").style.display="none";
			pdfjsLib.GlobalWorkerOptions.workerSrc ='plugins/pdf.worker.js';
			var currPage = 1;
			var numPages = 0;
			var thePDF = null;
			var loadingTask = pdfjsLib.getDocument(file);
				loadingTask.promise.then(function(pdf) {
				thePDF = pdf;
				numPages = pdf.numPages;
				pdf.getPage( 1 ).then( handlePages );
			});
			function handlePages(page)
			{
				debugger
				var scale = 0.90;
				var viewport = page.getViewport({ scale: scale, });
				var canvas = document.createElement( "canvas" );
				var context = canvas.getContext('2d');
				//context.textAlign = "center";
				canvas.height = viewport.height;
				canvas.width = viewport.width;;
				page.render({canvasContext: context, viewport: viewport});
				debugger;
				
					document.getElementById("preview_div").appendChild(canvas); 
				
				
				//document.getElementById("preview_div").innerHTML=canvas;				
				currPage++;
				if ( thePDF !== null && currPage <= numPages )
				{
					thePDF.getPage( currPage ).then( handlePages );
				}
			}

		}
	}
}

function set_share_info(doc_upload_id,doc_name,doc_type){
	document.getElementById("recently_upload_file").style.display="none";
	document.getElementById("update_doc_preview").style.display="none";
	document.getElementById("share_document").style.display="block";
	document.getElementById("share_doc_upload_id").value=doc_upload_id;
	document.getElementById("share_doc_name").value=doc_name;
	document.getElementById("share_doc_type").value=doc_type;
}

function share_doc(){
	debugger;
	 var share_doc_upload_id = document.getElementById("share_doc_upload_id").value;
	 var share_profile_name = document.getElementById("share_profile_name").value;
	    $.ajax({
			type: 'post',
			url: 'dal/dal_dashboard.php',
			data: {
				share_doc: 'share_doc',
				share_doc_upload_id:share_doc_upload_id,
				share_profile_name:share_profile_name
			},
			success: function (response) {
				debugger;
				if (response > 0) {
					document.getElementById("share_document").style.display="none";
					document.getElementById("recently_upload_file").style.display="block";
				}
			}
		});
}


function edit_doc(){
	debugger;
	var doc_upload_id = document.getElementById("edit_doc_id").value;
	debugger;
	    $.ajax({
			type: 'post',
			url: 'dal/dal_dashboard.php',
			data: {
				edit_doc: 'edit_doc',
				doc_upload_id:doc_upload_id
			},
			success: function (response) {
				debugger;
				location.href = "add_document.php"
			}
		});
}
function print_doc(file){
	debugger;
	var ext = file.split('.');
	if(ext[1]=="jpg" || ext[1]=="png" || ext[1]=="jpeg"){
		printJS({printable:file, type: 'image'});
	}else if(ext[1]=="pdf"){
		printJS('docvault/'+file)
	}
}

function open_modal(doc_upload_id="",file="",mode){
	debugger;
	if(mode==1){
	    if(document.getElementById('add_doc_file').value==""){
			alert("Please select file first");
			return;
		}else{
			var file = document.getElementById('add_doc_file').files[0];
			get_doc_info(doc_upload_id,file,1);
		}
	}else{
		if(document.getElementById('add_doc_file').value==""){
			get_doc_info(doc_upload_id,file,2);
		}else{
			var file = document.getElementById('add_doc_file').files[0];
			get_doc_info(doc_upload_id,file,1);
		}
		
	}
	document.getElementById("id01").style.display="block";
}

function clear_session(){
debugger;
	$.ajax
		({
			type: 'post',
			url: 'dal/dal_dashboard.php',
			data: {
				clearsession: 'clearsession',
			},
			success: function (response) {
				debugger;
				location.href = "add_document.php";
			}
		});
}

function delete_doc(){
	debugger;
	var doc_upload_id = document.getElementById("edit_doc_id").value;
	var edit_file_path = document.getElementById("edit_file_path").value;
	if(confirm("Are you sure you want to delete this file?")){
	    $.ajax({
			type: 'post',
			url: 'dal/dal_dashboard.php',
			data: {
				delete_doc: 'delete_doc',
				doc_upload_id:doc_upload_id,
				edit_file_path:edit_file_path,
			},
			success: function (response) {
				debugger
				document.getElementById("update_doc_preview").style.display="none";
				document.getElementById("recently_upload_file").style.display="block";
				location.reload();
			}
		});
	}
}
function apply_table(){
    $('#tbldoclist').DataTable({
	    destroy:true,
	    scrollY:"300px",
		scrollCollapse: true,
	    paging: false,
    });
	$('#tbldocdetails').DataTable({
	    destroy:true,
	    scrollY:"300px",
		scrollCollapse: true,
	    paging: false,
    });
}

function init_tables(){
	document.getElementById("delete_file").style.display="none";
	document.getElementById("update_doc_preview").style.display="none";
	$.ajax
                ({
                  type: 'post',
                  url: 'dal/dal_dashboard.php',
                  data: {
                    list_doc: 'list_doc'
                  }, success: function (response) {
					  debugger;
					   document.getElementById("deleted_doc_prev_div").style.display="none";
					  document.getElementById("list_doc_div").style.display="block";
					  document.getElementById("filldata1").innerHTML="";
                    $("#filldata1").append(response);
                  }
                });
				$.ajax
                ({
                  type: 'post',
                  url: 'dal/dal_dashboard.php',
                  data: {
                    recently_doc: 'recently_doc'
                  }, success: function (response) {
					   document.getElementById("deleted_doc_prev_div").style.display="none";
					  document.getElementById("recently_upload_file").style.display="block";
					  document.getElementById("filldata").innerHTML="";
                    $("#filldata").append(response);
                  }
                });
				$(document).ajaxStart(function () {
				  $("#imgLoading").show();
				}).ajaxStop(function () {
				  $("#imgLoading").hide();
					$('#tbldoclist').DataTable({
					destroy: true,
					scrollX: true,
					scrollCollapse: true,
					paging: true,
				});	
				$('#tbldocdetails').DataTable({
					destroy: true,
					scrollX: true,
					scrollCollapse: true,
					paging: true,
				});	
		});
	
}
function deleted_table(){
	document.getElementById("recently_upload_file").style.display="none";
	document.getElementById("update_doc_preview").style.display="none";
	$.ajax
                ({
                  type: 'post',
                  url: 'dal/dal_dashboard.php',
                  data: {
                    deleted_doc: 'deleted_doc'
                  }, success: function (response) {
					  debugger;
					  document.getElementById("list_doc_div").style.display="none";
					  document.getElementById("delete_file").style.display="block";
					  document.getElementById("filldata2").innerHTML="";
					  $("#filldata2").append(response);
                  }
                });
				$(document).ajaxStart(function () {
				  $("#imgLoading").show();
				}).ajaxStop(function () {
				  $("#imgLoading").hide();
					$('#tbldeletedoc').DataTable({
					destroy: true,
					//scrollX: true,
					scrollCollapse: true,
					paging: true,
				});	
		});
}

function validate_document(){
	var doc_upload_id = document.getElementById("doc_upload_id").value;
	var com_id = document.getElementById("profile").value;
    var doc_name = document.getElementById("add_doc_name").value;
    var doc_type_id = document.getElementById("doc_type").value;
	if(com_id!="" && doc_name!="" && doc_type_id!=""){
		$.ajax
		({
			type: 'post',
			url: 'dal/dal_dashboard.php',
			data: {
				validate_document: 'validate_document',
				doc_upload_id:doc_upload_id,
				com_id:com_id,
				doc_name:doc_name,
				doc_type_id:doc_type_id
			},
			success: function (response) {
				debugger;
				if(response==1){
					alert("Already exists...");
					document.getElementById("profile").value="";
					document.getElementById("add_doc_name").value="";
					document.getElementById("doc_type").value="";
					return;
				}
			}
		});
	}
}
