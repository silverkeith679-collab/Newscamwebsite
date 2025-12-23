// VIP按钮文字统一修改为"Join Now"
(function() {
    console.log('[VIP按钮] 脚本已加载');
    
    // 检查当前页面是否是VIP页面
    var currentUrl = window.location.href;
    var isVipPage = currentUrl.indexOf('/vip') > -1 || 
                    currentUrl.indexOf('vip') > -1 || 
                    document.querySelector('.vip-page') !== null ||
                    document.querySelector('[class*="vip"]') !== null;
    
    if (!isVipPage) {
        console.log('[VIP按钮] 当前不是VIP页面，脚本不执行');
        return;
    }
    
    console.log('[VIP按钮] 检测到VIP页面，开始执行');
    
    // 统一使用的按钮文字
    var JOIN_NOW_TEXT = 'Join Now';
    
    // 各语言的"续费"关键词列表
    var renewKeywords = [
        '续费', '續費',  // 中文
        'Renew', 'renew',  // 英文
        'Perbarui',  // 印尼语
        '更新',  // 日语/繁体
        'Gia hạn', 'gia hạn',  // 越南语
        'Renovar', 'renovar',  // 西班牙语/葡萄牙语
        'ต่ออายุ',  // 泰语
        'नवीनीकरण',  // 印地语
        'Perbaharui'  // 马来语
    ];
    
    // 修改所有VIP按钮文字
    function fixVipButtons() {
        console.log('[VIP按钮] 开始检查并修改续费按钮，统一改为:', JOIN_NOW_TEXT);
        
        // 查找所有元素
        var allElements = document.querySelectorAll('*');
        
        var fixedCount = 0;
        for (var i = 0; i < allElements.length; i++) {
            var element = allElements[i];
            
            // 只处理直接包含文本的元素（没有子元素或子元素很少）
            if (element.children.length <= 1) {
                var text = element.textContent || element.innerText;
                
                if (text) {
                    text = text.trim();
                    
                    // 检查是否包含任何续费关键词
                    var isRenewButton = false;
                    for (var j = 0; j < renewKeywords.length; j++) {
                        if (text.indexOf(renewKeywords[j]) > -1) {
                            isRenewButton = true;
                            break;
                        }
                    }
                    
                    if (isRenewButton) {
                        // 替换文本内容
                        if (element.childNodes.length === 1 && element.childNodes[0].nodeType === 3) {
                            // 纯文本节点
                            element.textContent = JOIN_NOW_TEXT;
                            fixedCount++;
                            console.log('[VIP按钮] 已修改元素:', text, '->', JOIN_NOW_TEXT);
                        } else if (element.children.length === 0) {
                            // 没有子元素
                            element.textContent = JOIN_NOW_TEXT;
                            fixedCount++;
                            console.log('[VIP按钮] 已修改元素:', text, '->', JOIN_NOW_TEXT);
                        }
                    }
                }
            }
        }
        
        if (fixedCount > 0) {
            console.log('[VIP按钮] 共修改了', fixedCount, '个元素');
        } else {
            console.log('[VIP按钮] 未找到需要修改的按钮');
        }
    }
    
    // 使用MutationObserver监听DOM变化
    function startObserver() {
        var observer = new MutationObserver(function(mutations) {
            setTimeout(fixVipButtons, 100);
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        console.log('[VIP按钮] DOM监听已启动');
    }
    
    // 初始化
    function init() {
        fixVipButtons();
        
        setTimeout(fixVipButtons, 500);
        setTimeout(fixVipButtons, 1000);
        setTimeout(fixVipButtons, 2000);
        setTimeout(fixVipButtons, 3000);
        
        startObserver();
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    console.log('[VIP按钮] 初始化完成');
})();
