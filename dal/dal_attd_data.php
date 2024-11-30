<?php
session_start();
include 'db.php';
include 'load_data.php';
$serverdate = date('m/d/y');
$today = date("Y-m-d", strtotime($serverdate));

if(isset($_POST['attd_list'])) {
    $attendance_details = get_data("*","tbl_attd_data");
    $output = '<table id="tbl_attendancedetails" class="display" style="width:100%;">
                 <thead>
				    <tr>
					  <th>No</th>
				      <th>Date</th>
					  <th>Present/Absent</th>
				    </tr>
                </thead>
				<tbody>';
	if (isset($attendance_details)) {
        while ($r = mysqli_fetch_array($attendance_details )) {	
			$is_present='Absent';
			if($r['is_present']==1){
				$is_present='Present';
			}
			$output = $output . '<tr>
			<td>'.$r["attd_no"] . '</td>
			<td>'.date('d-m-Y h:i:s', strtotime($r["attd_date"])) .'</td>
			<td>'.$is_present.'</td>
		</tr>';
      }
      $output = $output . '</tbody></table>';
    } 
    echo $output;
}
?>