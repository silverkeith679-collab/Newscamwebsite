// VIP购买重复检查处理
(function() {
    'use strict';
    
    console.log('[VIP检查] 脚本已加载');
    
    // 获取用户当前VIP等级信息
    function getUserVipLevel() {
        // 尝试从localStorage获取用户信息
        try {
            const userInfo = localStorage.getItem('userInfo');
            if (userInfo) {
                const user = JSON.parse(userInfo);
                return user.vip_level || 0;
            }
        } catch (e) {
            console.log('[VIP检查] 无法从localStorage获取用户信息');
        }
        return null;
    }
    
    // 监听页面变化，等待VIP购买按钮出现
    function initVipCheck() {
        // 使用 MutationObserver 监听 DOM 变化
        const observer = new MutationObserver(function(mutations) {
            // 查找VIP购买相关的按钮或表单
            const vipBuyButtons = document.querySelectorAll('[class*="vip"], [class*="buy"], button');
            
            vipBuyButtons.forEach(function(button) {
                const buttonText = button.textContent || button.innerText;
                
                // 如果是VIP购买按钮
                if (buttonText && (
                    buttonText.includes('购买') || 
                    buttonText.includes('Buy') || 
                    buttonText.includes('加入') ||
                    buttonText.includes('Join')
                )) {
                    // 检查是否已经添加过监听器
                    if (!button.dataset.vipCheckListenerAdded) {
                        button.dataset.vipCheckListenerAdded = 'true';
                        
                        // 添加点击事件监听
                        button.addEventListener('click', function(e) {
                            console.log('[VIP检查] VIP购买按钮被点击');
                            
                            // 延迟执行，等待弹窗出现
                            setTimeout(function() {
                                checkVipPurchase();
                            }, 300);
                        });
                    }
                }
            });
        });
        
        // 开始观察
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        console.log('[VIP检查] DOM监听已启动');
    }
    
    // 检查VIP购买是否重复
    function checkVipPurchase() {
        console.log('[VIP检查] 检查VIP购买状态');
        
        // 查找所有可能的弹窗容器
        const dialogs = document.querySelectorAll('.van-dialog, .van-popup, [class*="dialog"], [class*="popup"], [class*="modal"]');
        
        dialogs.forEach(function(dialog) {
            // 检查弹窗内容
            const dialogText = dialog.textContent || dialog.innerText;
            
            // 如果弹窗包含VIP相关内容
            if (dialogText && (
                dialogText.includes('VIP') || 
                dialogText.includes('等级') ||
                dialogText.includes('Level')
            )) {
                console.log('[VIP检查] 找到VIP弹窗');
                
                // 获取用户当前VIP等级
                const currentVipLevel = getUserVipLevel();
                
                // 尝试从弹窗中提取要购买的VIP等级
                // 这里需要根据实际页面结构调整
                const vipLevelMatch = dialogText.match(/VIP\s*(\d+)|等级\s*(\d+)|Level\s*(\d+)/i);
                const targetVipLevel = vipLevelMatch ? parseInt(vipLevelMatch[1] || vipLevelMatch[2] || vipLevelMatch[3]) : null;
                
                console.log('[VIP检查] 当前等级:', currentVipLevel, '目标等级:', targetVipLevel);
                
                // 如果用户已有相同或更高等级，阻止购买
                if (currentVipLevel !== null && targetVipLevel !== null && currentVipLevel >= targetVipLevel) {
                    // 查找确认按钮
                    const confirmButton = dialog.querySelector('.van-dialog__confirm, button[class*="confirm"], button[class*="ok"]');
                    
                    if (confirmButton && !dialog.dataset.vipCheckProcessed) {
                        dialog.dataset.vipCheckProcessed = 'true';
                        
                        // 拦截确认按钮的点击事件
                        confirmButton.addEventListener('click', function(e) {
                            e.stopPropagation();
                            e.preventDefault();
                            
                            // 根据语言显示提示
                            const lang = document.documentElement.lang || 'cn';
                            let message = '您已拥有VIP' + currentVipLevel + '等级，无法购买相同或更低等级的VIP';
                            
                            if (lang === 'en' || lang.startsWith('en')) {
                                message = 'You already have VIP' + currentVipLevel + ', cannot purchase the same or lower level VIP';
                            } else if (lang === 'id') {
                                message = 'Anda sudah memiliki VIP' + currentVipLevel + ', tidak dapat membeli VIP level yang sama atau lebih rendah';
                            } else if (lang === 'pt') {
                                message = 'Você já possui VIP' + currentVipLevel + ', não pode comprar VIP do mesmo nível ou inferior';
                            }
                            
                            alert(message);
                            console.log('[VIP检查] 阻止重复购买');
                            return false;
                        }, true);
                    }
                }
            }
        });
    }
    
    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVipCheck);
    } else {
        initVipCheck();
    }
    
    console.log('[VIP检查] 初始化完成');
})();
