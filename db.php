<?php

$serverName = "DESKTOP-1LBADG1\SQLEXPRESS";

$connectionOptions = array(
    "Database" => "gamehub",
    "TrustServerCertificate" => true
);

$conn = sqlsrv_connect($serverName, $connectionOptions);

if ($conn === false) {
    die("Database connection failed:<br>");
    print_r(sqlsrv_errors());
}

echo "Database connected successfully!";
?>