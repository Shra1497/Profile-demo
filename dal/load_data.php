<?php

function get_data($Cols, $Table) {
  //$con=mysqli_connect("49.50.88.43:3306","root","Integrate1234!@#$","rk");
  include 'db.php';
  mysqli_query($con, "set character_set_results='utf8'");
  $select = mysqli_query($con, "select " . $Cols . " from " . $Table);
  if (mysqli_num_rows($select) > 0) {
    return $select;
  } else {
    return null;
  }
}
function execute_query_and_retunvalue($column, $table_name_where_condition, $return_val) {
  include 'db.php';
  $query = "Select " . $column . " From " . $table_name_where_condition;
  //echo $query .'<br>';
  
  mysqli_query($con, "set character_set_results='utf8'");
  $result = mysqli_query($con, $query);
  if (mysqli_num_rows($result) > 0) {
    $row = mysqli_fetch_assoc($result);
    return $row[$return_val];
  }
  mysqli_close($con);
}
?>