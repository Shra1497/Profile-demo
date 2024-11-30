<?php
include 'dal/db.php';
$query = "SELECT count(*) as present_absent_count, is_present,
     case
         when is_present = 1 then 'Present'
         when is_present = 0 then 'Absent'
       end as attendance FROM tbl_attd_data GROUP BY is_present ;";
$result = mysqli_query($con, $query);
$i=0;
while ($row = mysqli_fetch_array($result)) {
    $label[$i] = $row["attendance"];
    $count[$i] = $row["present_absent_count"];
    $i++;
}
?>
<!DOCTYPE html>
<html>
<head>
<?php 
include 'header.php';
?>
<script type="text/javascript"
    src="https://www.gstatic.com/charts/loader.js"></script>
<script type="text/javascript">  
google.charts.load('current', {'packages':['corechart']});  
google.charts.setOnLoadCallback(drawPieChart);  

function drawPieChart()  
{  
    var pie = google.visualization.arrayToDataTable([  
              ['attendancede', 'Numbder'],
              ['<?php echo $label[0]; ?>', <?php echo $count[0]; ?>],
              ['<?php echo $label[1]; ?>', <?php echo $count[1]; ?>],
                    
         ]);  
    var header = {  
          title: 'Percentage of User attendance',
          slices: {0: {color: '#666666'}, 1:{color: '#006EFF'}}
         };  
    var piechart = new google.visualization.PieChart(document.getElementById('piechart'));  
    piechart.draw(pie, header);  
} 

google.charts.load('current', {packages: ['corechart', 'bar']});
google.charts.setOnLoadCallback(drawColumnChart);

function drawColumnChart() {
    var bar = google.visualization.arrayToDataTable([
           ['attendance','Count',{ role: "style" } ],
           ['<?php echo $label[1]; ?>', <?php echo $count[1]; ?>,"#006EFF"],
           ['<?php echo $label[0]; ?>', <?php echo $count[0]; ?>,"#666666"]
           ]);
    var columnview = new google.visualization.DataView(bar);
     columnview.setColumns([0, 1,
               { calc: "stringify",
                 sourceColumn: 1,
                 type: "string",
                 role: "annotation" },
               2]);       
    var header = {
    title: 'User Attendance',
    bar: {groupWidth: "50%"}
    };
    var barchart = new google.visualization.ColumnChart(document.getElementById("columnchart"));
    barchart.draw(columnview, header);
}
</script>
</head>
<body>
<?php 
include 'menu.php';
?>
<div class="w3-container w3-margin-top">
<h3 class="w3-border-bottom w3-border-black" style="width:100%;" id="page_header"><b>Dashboard</b><label id="name_header" class=" w3-text-blue w3-right"><?php if(isset($_SESSION['username']) && $_SESSION['username']!=''){ echo $_SESSION['username'];}?></label></h3>		
    <div id="piechart"></div>
    <div id="columnchart"></div>
	</div>
</body>
</html>
