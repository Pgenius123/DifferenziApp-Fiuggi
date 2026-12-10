package it.fiuggi.differenziapp;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.graphics.Color;
public class MainActivity extends Activity {
  @Override public void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().setStatusBarColor(Color.rgb(16,42,67));
    getWindow().setNavigationBarColor(Color.rgb(16,42,67));
    WebView w=new WebView(this);
    w.setBackgroundColor(Color.rgb(243,247,245));
    WebSettings s=w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(false); s.setAllowFileAccess(true);
    w.setWebViewClient(new WebViewClient());
    setContentView(w); w.loadUrl("file:///android_asset/www/index.html");
  }
}
