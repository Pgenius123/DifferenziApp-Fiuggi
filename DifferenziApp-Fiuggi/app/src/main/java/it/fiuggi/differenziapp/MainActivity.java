package it.fiuggi.differenziapp;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class MainActivity extends Activity {
    private final int green = Color.rgb(24, 134, 75);
    private final int dark = Color.rgb(28, 48, 38);
    private final int muted = Color.rgb(105, 120, 110);
    private LinearLayout root;
    private LocalDate selected = LocalDate.now();
    private final DateTimeFormatter dateFmt = DateTimeFormatter.ofPattern("EEEE d MMMM yyyy", Locale.ITALIAN);

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(17,107,58));
        getWindow().setNavigationBarColor(Color.WHITE);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        render();
    }

    private void render() {
        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(dp(20), dp(18), dp(20), dp(28));
        root.setBackgroundColor(Color.rgb(246,249,246));
        scroll.addView(root);
        setContentView(scroll);

        TextView brand = text("♻  DIFFERENZIAPP FIUGGI", 14, green, true);
        root.addView(brand);
        TextView title = text("La raccolta di oggi", 27, dark, true);
        LinearLayout.LayoutParams tp = params(); tp.topMargin = dp(18); root.addView(title,tp);
        TextView date = text(capitalize(selected.format(dateFmt)), 15, muted, false);
        LinearLayout.LayoutParams dp = params(); dp.topMargin = dp(5); root.addView(date,dp);

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL); card.setPadding(dp(20),dp(22),dp(20),dp(22));
        card.setBackground(round(Color.WHITE, dp(18)));
        LinearLayout.LayoutParams cp = params(); cp.topMargin=dp(22); root.addView(card,cp);
        String waste = collection(selected);
        TextView emoji = text(icon(waste), 36, green, true); card.addView(emoji);
        TextView wasteTitle = text(waste, 25, dark, true); LinearLayout.LayoutParams wp=params(); wp.topMargin=dp(10); card.addView(wasteTitle,wp);
        TextView hint = text(waste.equals("Nessuna raccolta") ? "Oggi non è previsto il ritiro porta a porta." : "Ricorda di esporre il contenitore corretto.", 14, muted, false);
        LinearLayout.LayoutParams hp=params(); hp.topMargin=dp(8); card.addView(hint,hp);

        LinearLayout nav = new LinearLayout(this); nav.setGravity(Gravity.CENTER); nav.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams np=params(); np.topMargin=dp(18); root.addView(nav,np);
        Button prev = button("‹ Giorno prima"); nav.addView(prev,new LinearLayout.LayoutParams(0,dp(46),1));
        Button next = button("Giorno dopo ›"); LinearLayout.LayoutParams nx=new LinearLayout.LayoutParams(0,dp(46),1); nx.leftMargin=dp(10); nav.addView(next,nx);
        prev.setOnClickListener(v->{selected=selected.minusDays(1);render();});
        next.setOnClickListener(v->{selected=selected.plusDays(1);render();});
        Button today = button("Torna a oggi"); LinearLayout.LayoutParams bt=params(); bt.topMargin=dp(10); root.addView(today,bt);
        today.setOnClickListener(v->{selected=LocalDate.now();render();});

        TextView week = text("Calendario settimanale",19,dark,true); LinearLayout.LayoutParams wh=params(); wh.topMargin=dp(28); root.addView(week,wh);
        String[] days={"Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato","Domenica"};
        for(int i=0;i<7;i++){
            LocalDate d=selected.with(DayOfWeek.MONDAY).plusDays(i);
            LinearLayout line=new LinearLayout(this); line.setGravity(Gravity.CENTER_VERTICAL); line.setPadding(dp(14),dp(13),dp(14),dp(13)); line.setBackground(round(d.equals(selected)?0xFFE5F3E9:Color.WHITE,dp(12)));
            LinearLayout.LayoutParams lp=params(); lp.topMargin=dp(7); root.addView(line,lp);
            TextView day=text(days[i],14,dark,true); line.addView(day,new LinearLayout.LayoutParams(0,-2,1));
            TextView what=text(collection(d),14,green,true); line.addView(what);
        }

        TextView rules=text("Orari di esposizione",19,dark,true); LinearLayout.LayoutParams rp=params(); rp.topMargin=dp(28); root.addView(rules,rp);
        TextView rule=text("Da ottobre a marzo: dalle 18:00 della sera precedente.\nDa aprile a settembre: dalle 21:00 della sera precedente.\nIn ogni caso entro le 05:00 del giorno di raccolta.",14,muted,false);
        LinearLayout.LayoutParams rlp=params(); rlp.topMargin=dp(9); root.addView(rule,rlp);
        TextView source=text("Calendario e informazioni: Tekneko – Comune di Fiuggi.\nNumero verde: 800 272 670",13,muted,false);
        LinearLayout.LayoutParams slp=params(); slp.topMargin=dp(24); root.addView(source,slp);
    }

    private String collection(LocalDate d) {
        switch(d.getDayOfWeek()) {
            case MONDAY: case WEDNESDAY: case SATURDAY: return "Organico";
            case TUESDAY: return "Secco residuo";
            case FRIDAY: return "Plastica e metalli";
            case THURSDAY:
                // 10 dicembre 2026 è stato indicato come giorno della carta; carta e vetro si alternano ogni 14 giorni.
                long weeks = ChronoUnit.DAYS.between(LocalDate.of(2026,12,10), d) / 14;
                long days = ChronoUnit.DAYS.between(LocalDate.of(2026,12,10), d);
                return (days % 14 == 0) ? "Carta" : "Vetro";
            default: return "Nessuna raccolta";
        }
    }
    private String icon(String s){ if(s.equals("Organico"))return "🍃"; if(s.equals("Secco residuo"))return "🗑️"; if(s.equals("Plastica e metalli"))return "🧴"; if(s.equals("Carta"))return "📄"; if(s.equals("Vetro"))return "🍾"; return "🌿"; }
    private TextView text(String s,int size,int color,boolean bold){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(color);if(bold)t.setTypeface(null,Typeface.BOLD);return t;}
    private Button button(String s){Button b=new Button(this);b.setText(s);b.setTextColor(green);b.setTextSize(13);b.setAllCaps(false);b.setBackground(round(Color.WHITE,dp(12)));return b;}
    private GradientDrawable round(int color,int radius){GradientDrawable g=new GradientDrawable();g.setColor(color);g.setCornerRadius(radius);return g;}
    private LinearLayout.LayoutParams params(){return new LinearLayout.LayoutParams(-1,-2);}
    private int dp(int x){return (int)(x*getResources().getDisplayMetrics().density+0.5f);}
    private String capitalize(String s){return s.substring(0,1).toUpperCase(Locale.ITALIAN)+s.substring(1);}
}
