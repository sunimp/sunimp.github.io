---
title: "UIWebView 设置字体大小、颜色、背景色"
date: 2015-10-26T19:39:38+08:00
permalink: "2015/10/26/2015-10-26-uiwebview-设置字体大小、颜色、背景色"
categories: ["iOS 开发"]
tags: ["iOS 开发"]
---

```objc
- (void)webViewDidFinishLoad:(UIWebView *)webView
{
    //字体大小
    [webView stringByEvaluatingJavaScriptFromString:@"document.getElementsByTagName('body')[0].style.webkitTextSizeAdjust= '200%'"];
    //字体颜色
    [webView stringByEvaluatingJavaScriptFromString:@"document.getElementsByTagName('body')[0].style.webkitTextFillColor= 'green'"];
    //页面背景色
    [webView stringByEvaluatingJavaScriptFromString:@"document.getElementsByTagName('body')[0].style.background='#ffffff'"];
}
```
