@echo off
setlocal
cd /d "%~dp0"
set "COOKBOOK_DATA_DIR=%LOCALAPPDATA%\CookBook"
set "COOKBOOK_ORIGIN=http://localhost:8081"
set "COOKBOOK_DB=%COOKBOOK_DATA_DIR%\cookbook.sqlite3"
echo CookBook - local SQLite
echo Database: %COOKBOOK_DATA_DIR%\cookbook.sqlite3
echo Keep this window open. Browse to http://localhost:8081 after startup.
echo Press Ctrl+C to stop.
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; sys.exit(0 if sys.version_info >= (3,9) else 1)"
  if errorlevel 1 goto python_missing
  py -3 server.py
  goto done
)
where python >nul 2>nul
if errorlevel 1 goto python_missing
python -c "import sys; sys.exit(0 if sys.version_info >= (3,9) else 1)"
if errorlevel 1 goto python_missing
python server.py
goto done
:python_missing
echo Please install Python 3.9 or newer on Windows and enable PATH.
:done
pause
endlocal
