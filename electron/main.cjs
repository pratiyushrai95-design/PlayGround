const {app,BrowserWindow}=require('electron');const path=require('path');
function create(){const w=new BrowserWindow({width:1280,height:720,backgroundColor:'#101c18',webPreferences:{contextIsolation:true}});w.setMenuBarVisibility(false);w.loadFile(path.join(__dirname,'../dist/index.html'))}
app.whenReady().then(create);app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
