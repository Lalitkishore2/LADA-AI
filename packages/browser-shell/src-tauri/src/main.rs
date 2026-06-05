#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

#[tauri::command]
fn eval_on_webview(app: tauri::AppHandle, label: String, script: String) -> Result<(), String> {
    if let Some(wv) = app.get_webview(&label) {
        wv.eval(&script).map_err(|e| e.to_string())
    } else {
        Err(format!("Webview '{}' not found", label))
    }
}

fn main() {
  tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![eval_on_webview])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
