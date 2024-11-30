<?php
session_start();
$adduserdate = date('Y-m-d h:m:s');
date_default_timezone_set("Asia/Calcutta");
include 'dal/load_data.php';
include 'dal/db.php';
ini_set('max_execution_time', 30000);
if(isset($_FILES['dat_file']) && $_FILES['dat_file']['name']!=""){
$attendance_info = file($_FILES['dat_file']['name']);
$col_array = preg_split('/\r\n|\r|\n/', $attendance_info[0]);
$cnt=0;
$sr_no=0;
for($i=0;$i<sizeof($col_array);$i++){
	$sr_no++;
	$new_rec =preg_split('/\s+/', $col_array[$i]);
	$date = date('Y-m-d H:i:s',strtotime($new_rec[1].' '.$new_rec[2]));
	//echo "insert into tbl_attd_data(attd_no,attd_date,is_present) values($col_array[1],'$date','$col_array[4]')";
	$query = mysqli_query($con, "insert into tbl_attd_data(attd_id,attd_no,attd_date,is_present) values($sr_no,$new_rec[0],'$date','$new_rec[3]')");
	$cnt++;
}
if(sizeof($col_array)==$cnt){
	echo "1";
}else{
	$unsucc = sizeof($col_array)-$cnt;
	echo sizeof($col_array).'#'.$cnt.'#'.$unsucc;
}
}else{
	echo 0;
}
?>