import {GetCountdownTimer, SetCountdownTimer, GetUserConfig, BarTime, HumanTime} from './common.js';

/**
 * @since 2024-09-23 定时任务
 */
let interval = null, timer = null, badgeText = null, sameTextCount = 0;

/**
 * @title 更新插件图标
 * @author start2004
 * @since 2024-09-23
 *
 * @return {null}
 */
async function UpdateTimeBar() {
    /**
     * @since 2024-09-23 读取配置
     */
    // console.log("倒计时配置", timer);
    if(timer === null){
        timer = await GetCountdownTimer();
    } else {}
    // console.log("UpateTimeBar函数执行");

    /**
     * @since 2024-09-23 倒计时暂停
     */
    if(timer.pause){
        BarText(BarTime(timer.pausetime), "#ffa116");

        /**
         * @since 2024-09-23 清除定时任务
         */
        ClearInterval();

        return ;
    } else {}

    /**
     * @since 2024-09-23 倒计时结束
     */
    if(timer.done){
        BarText("");

        /**
         * @since 2024-09-23 清除定时任务
         */
        ClearInterval();
        SetCountdownTimer(timer);

        return ;
    } else {}

    /**
     * @since 2024-09-23 计算时间差
     */
    let now = parseInt(new Date().getTime() / 1000);
    let diff = timer.endtime - now;
    if(diff > 0){
        BarText(BarTime(diff));

        /**
         * @since 2024-09-23 启动定时任务
         */
        if(interval === null){
            interval = setInterval(UpdateTimeBar, 250);
        } else {}
    } else {
        BarText("");

        /**
         * @since 2024-09-24 浏览器关闭，导致无法及时通知，超过60分钟，不通知
         */
        if(diff >= -3600){
            /**
             * @since 2024-09-30 获取用户配置，结束的通知方式
             */
            const config = await GetUserConfig();
            // console.log("用户配置", config);

            for(let i in config["notification"]){
                // console.log("通知方式", config["notification"][i]);
                switch (config["notification"][i]){
                    case "tab":
                        /**
                         * @since 2024-09-29 新页面
                         */
                        chrome.tabs.create({url: chrome.runtime.getURL("../html/notification.html")});
                        break;
                    case "bar":
                        /**
                         * @since 2024-09-27 超过1分钟，增加超时提醒
                         */
                        let timeoutMessage = "";
                        if(diff <= -60){
                            timeoutMessage = chrome.i18n.getMessage("timeout_reminder").replace("100", parseInt(Math.abs(diff)/60));
                        } else {}
                        // console.log("超时信息", timeoutMessage);

                        /**
                         * @since 2024-09-24 消息提醒，倒计时结束
                         */
                        let msg = chrome.i18n.getMessage("countdown_has_ended").replace(chrome.i18n.getMessage("time_replace"), HumanTime(timer.countdowntime)) + timeoutMessage;
                        // console.log("通知栏信息", msg);
                        chrome.notifications.create('', {
                            type: 'basic',
                            iconUrl: '../image/icon_128.png',
                            title: chrome.i18n.getMessage("notification_bar_title"),
                            message: msg
                        });
                        break;
                    default:
                }
            }
        } else {}

        /**
         * @since 2024-09-23 停止任务
         */
        timer.done = true;
        timer.lastendtime = timer.endtime;
        SetCountdownTimer(timer);

        /**
         * @since 2024-09-23 清除定时任务
         */
        ClearInterval();
    }
}

/**
 * @title 插件栏图标显示信息
 * @author start2004
 * @since 2024-09-23
 *
 * @param {string} text 图标显示的信息
 * @param {string} bgColor 背景色
 * @return {null}
 */
function BarText(text, bgColor){
    /**
     * @since 2024-11-01 当不相同再更新，实际出现图标数字不更新
     * @since 2024-11-01 增加次数，10次强制更新一次
     * @since 2024-11-01 250ms更新一次，担心浏览器性能问题，崩溃的可能性
     * @since 2024-11-01 在分钟情况下，改成2.5秒变一次
     * @since 2024-11-01 如果1分钟更新一次，会出现不更新的情况，一直卡住一样
     *
     * @since 2025-06-09 分钟情况下，2.5秒变一次，经常性在某个时间点卡住
     * @since 2025-06-09 秒情况下，也出现卡住不更新，不知道是不是浏览器版本问题
     */
    // console.log(Date(), text, badgeText, sameTextCount);
    // if(text == badgeText && sameTextCount < 10){
    //     // console.log("不更新");
    //     sameTextCount++;
    //     return null;
    // } else {
    //     // console.log("更新=========================");
    //     badgeText = text;
    //     sameTextCount = 0;
    // }

    if(bgColor === undefined) bgColor = "#1A1A1A";
    chrome.action.setBadgeBackgroundColor({ color: bgColor });
    chrome.action.setBadgeTextColor({ color: '#F5F5F5' });
    chrome.action.setBadgeText({text: text});
}

/**
 * @title 清理定时任务
 * @author start2004
 * @since 2024-09-24
 *
 * @return {null}
 */
function ClearInterval(){
    if(interval !== null) {
        clearInterval(interval);
        interval = null;
    } else {}
}

/**
 * @title 接收popup.js传递来的信息
 * @author start2004
 * @since 2024-09-23
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "update-timer") {
        /**
         * @since 2024-10-30 透传过来，更新图标文字
         */
        badgeText = null;
        timer = message.data;
        UpdateTimeBar();
    } else {}
    // return true;
});

/**
 * @title 浏览器启动时触发
 * @author start2004
 * @since 2024-09-24
 */
chrome.runtime.onStartup.addListener(async() => {
    // console.log("浏览器启动触发 UpdateTimeBar");
    setTimeout(function (){UpdateTimeBar();}, 2000);
});

/**
 * @since 2024-11-14 备注说明
 * 在实际中，直接执行UpdateTimeBar比浏览器启动触发OnStartup快一些
 * 如果为了确保启动成功，2次事件都触发执行UpdateTimeBar，在 浏览器被关闭再打开 且 任务已经结束，会触发执行打开网页2次
 * 这里setTimeout延迟执行，否则太快，会导致chrome.notifications.create失败，推测可能是chrome服务未启动导致
 */
// console.log("直接触发执行UpdateTimeBar");
// setTimeout(function (){UpdateTimeBar();}, 2000);

/**
 * 快捷键响应
 */
chrome.commands.onCommand.addListener(async (command) => {
	console.log('Command:', command)
	if (timer === null) {
		timer = await GetCountdownTimer()
	}
	timer.pause = false
	timer.done = false
	timer.endtime = 0
	timer.pausetime = 0

	let now = parseInt(new Date().getTime() / 1000)
	let time = 0
	if (command === "minute0") {
		time = 0
		timer.done = true
	}
	else if (command === "minute1") { 
		time = 60
	}
	else if (command === "minute2") {
		time = 60 * 2
	}
	else if (command === "minute3") {
		time = 60 * 3
	}
	else if (command === "minute5") {
		time = 60 * 5
	}
	timer.endtime = now + time
	timer.countdowntime = time
	SetCountdownTimer(timer)
	UpdateTimeBar()
});