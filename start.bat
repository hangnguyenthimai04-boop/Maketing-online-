@echo off
chcp 65001 > nul
title Hệ Thống Quản Trị Marketing Nhà Hàng Hằng Huyền Bistro
echo ====================================================================
echo  ĐANG KHỞI ĐỘNG HỆ THỐNG FULLSTACK NHÀ HÀNG HẰNG HUYỀN BISTRO...
echo ====================================================================
echo.
start http://localhost:3000
node server.js
pause
