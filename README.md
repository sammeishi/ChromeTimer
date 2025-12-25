# timer-countdown

#### 介绍
倒计时钟

- 轻量级的倒计时钟，支持暂停和取消
- 用户可自定义倒计时间选项

## 版本更新日志

### 0.0.8

- 修正倒计时图标上时间不更新

### 0.0.7

2025-03-03

- `倒计时钟`改成`倒计时`

### 0.0.6

2025-02-26

- 提供浅色和深色模式选择

### 0.0.5

2024.11.15

- 增加多语言版本

#### 0.0.3

2024.10.29

- 优化代码，避免action.badgeText相同情况下反复写
- 增加音频播放提示，Chrome要求音频播放需要用户交互才能触发，目前是新开网页实现音频播放

# 说明

一个轻量级的倒计时钟，支持暂停和取消，用户可自定义倒计时间选项。

A lightweight countdown timer that supports pausing and cancellation, with customizable countdown time options for users.

# 初始化

```javascript
// 清除所有数据
await chrome.storage.local.clear();

// 查看数据
await chrome.storage.local.get()
```

# 注意

- `time_replace`必须是`countdown_has_ended`一部分
```javascript
// background.js
chrome.i18n.getMessage("countdown_has_ended").replace(chrome.i18n.getMessage("time_replace"), HumanTime(timer.countdowntime))
```

- `timeout_reminder`中时间必须数字`100`
```javascript
// background.js
chrome.i18n.getMessage("timeout_reminder").replace("100", parseInt(Math.abs(diff)/60))
```

- `default_checked_time`根据显示空间调整

- `sound_`后面是否需要空格

- `last_end_time`后面是否需要空格

# 语言

- zh_CN，简体中文
- zh_TW，繁体中文
- ru，俄语
- ja，日语
- ko，韩语
- en，英文
- de，德语
- fr，法语
- pt_PT，葡萄牙的葡萄牙语
- pt_BR，巴西的葡萄牙语
- es，西班牙的西班牙语
- es_419，拉丁美洲的西班牙语
- ar，阿拉伯语，搞不懂，放弃
- bn，孟加拉语
- hi，印地语

将下面一段话翻译成，ru俄语，ja日语，ko韩语，en英语，de德语，fr法语，pt_PT葡萄牙的葡萄牙语，pt_BR巴西的葡萄牙语，es西班牙的西班牙语，es_419拉丁美洲的西班牙语，bn孟加拉语，hi印地语，要求翻译符合当地语言习惯，直接给当地语言翻译，不用带上原文

- 轻量级的倒计时钟，支持暂停和取消
- 用户可自定义倒计时间选项

- 輕量級的倒數計時器，支援暫停和取消功能
- 使用者可以自訂倒數計時的時間選項

1. **俄语 (ru)**
- Легкий таймер обратного отсчета с возможностью паузы и отмены.
- Пользователи могут настроить параметры времени обратного отсчета.

2. **日语 (ja)**
- 軽量のカウントダウンタイマーで、一時停止とキャンセルが可能です。
- ユーザーはカウントダウンの時間をカスタマイズできます。

3. **韩语 (ko)**
- 경량 카운트다운 타이머, 일시 정지 및 취소 기능 지원.
- 사용자가 카운트다운 시간을 사용자 정의할 수 있습니다.

4. **英语 (en)**
- Lightweight countdown timer with pause and cancel features.
- Users can customize the countdown time options.

5. **德语 (de)**
- Leichter Countdown-Timer mit Pausen- und Abbruchfunktion.
- Benutzer können die Countdown-Zeitoptionen anpassen.

6. **法语 (fr)**
- Minuteur léger avec options de pause et d'annulation.
- Les utilisateurs peuvent personnaliser les options de temps du compte à rebours.

7. **葡萄牙的葡萄牙语 (pt_PT)**
- Temporizador de contagem regressiva leve com suporte a pausa e cancelamento.
- Os utilizadores podem personalizar as opções de tempo de contagem regressiva.

8. **巴西的葡萄牙语 (pt_BR)**
- Temporizador regressivo leve com funções de pausa e cancelamento.
- Usuários podem personalizar as opções de tempo do contador regressivo.

9. **西班牙的西班牙语 (es)**
- Temporizador de cuenta atrás ligero con pausa y cancelación.
- Los usuarios pueden personalizar las opciones de tiempo de cuenta atrás.

10. **拉丁美洲的西班牙语 (es_419)**
- Temporizador de cuenta regresiva ligero con pausa y cancelación.
- Los usuarios pueden personalizar las opciones de tiempo para la cuenta regresiva.

11. **孟加拉语 (bn)**
- লাইটওয়েট কাউন্টডাউন টাইমার, বিরতি এবং বাতিল সমর্থন করে।
- ব্যবহারকারীরা কাউন্টডাউন সময়ের বিকল্পগুলি কাস্টমাইজ করতে পারেন।

12. **印地语 (hi)**
- हल्का काउंटडाउन टाइमर, पॉज और रद्द करने की सुविधा के साथ।
- उपयोगकर्ता काउंटडाउन समय विकल्पों को अनुकूलित कर सकते हैं।


# 提示语

- 以下是chrome插件的locales的zh_CN文件，请改成zh_TW，符合台湾当地用语风格

- 西班牙当地，1小时，1分钟，1秒，有缩写吗

- 以下是chrome插件的locales的zh_TW文件，是否符合当地人语言习惯