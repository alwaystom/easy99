// ==UserScript==
// @name         easy99
// @namespace    easy99
// @version      v0.0.1
// @description  easy99
// @author       easy99
// @match        https://www.ea.com/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.easports.com/*/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.ea.com/*/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.easysbc.io/evolutions*
// @match        https://www.futbin.com/*
// @icon         data:image/png;base64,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
// @grant        GM_addStyle
// @grant        GM_openInTab
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      ea.com
// @connect      futbin.com
// @connect      futbin.org
// @connect      futcd.com
// @connect      futnext.com
// @connect      fut.gg
// @connect      fut.to
// @require      https://cdn.jsdelivr.net/npm/xstate@5.20.2/dist/xstate.umd.min.js
// @license      MIT
// @run-at       document-end
// ==/UserScript==


(async function() {
    'use strict';
    const { createMachine, createActor, fromPromise } = window.XState;

    let autoRollService = null;
    let goldRange = 87;
    let easy99Result = [];
    let easy99ResultDiv = null;

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }



    function waitForElementBySelector(selector, callback, timeout = 10000){
        return new Promise((resolve, reject)=>{
            let called = false;
            const observer = new MutationObserver((mutations, obs) => {
                const el = document.querySelector(selector);
                if (el && !called) {
                    obs.disconnect();
                    called = true;
                    callback(el);
                    resolve();
                }
            });

            observer.observe(document.body, { childList: true, subtree: true });

            // 超时自动断开观察器
            setTimeout(() => {
                if(!called){
                    observer.disconnect();
                    console.warn('等待元素超时:', selector);
                    reject();
                }
            }, timeout);

            const el = document.querySelector(selector);
            if(el && !called){
                called = true;
                callback(el);
                resolve()
            }
        })
    }



    function waitForElementByText(tagName, text, callback, timeout = 10000) {
        return new Promise((resolve, reject) =>{
            const elements = document.querySelectorAll(tagName);
            let find = false;
            for (const element of elements) {
                if (element.textContent.trim() === text) {
                    callback(element);
                    find = true;
                    resolve();
                    break;
                }
            }
            if(!find){
                const observer = new MutationObserver((mutations, obs) => {
                    const elements = document.querySelectorAll(tagName);

                    for (const element of elements) {
                        if (element.textContent.trim() === text) {
                            obs.disconnect();
                            callback(element);
                            find = true;
                            resolve()
                            break;
                        }
                    }
                });

                observer.observe(document.body, { childList: true, subtree: true });

                // 超时停止观察
                setTimeout(() => {
                    if(!find){
                        observer.disconnect();
                        console.warn('等待元素超时，未找到文本为:', text);
                        reject()
                    }

                }, timeout);
            }
        })
    }

    function waitForElementByFuzzyText(tagName, text, callback, timeout = 10000) {
        return new Promise((resolve, reject) =>{
            const elements = document.querySelectorAll(tagName);
            let find = false;
            for (const element of elements) {
                if (element.textContent.trim().includes(text)) {
                    callback(element);
                    find = true;
                    resolve();
                    break;
                }
            }
            if(!find){
                const observer = new MutationObserver((mutations, obs) => {
                    const elements = document.querySelectorAll(tagName);

                    for (const element of elements) {
                        if (element.textContent.trim().includes(text)) {
                            obs.disconnect();
                            callback(element);
                            find = true;
                            resolve()
                            break;
                        }
                    }
                });

                observer.observe(document.body, { childList: true, subtree: true });

                // 超时停止观察
                setTimeout(() => {
                    if(!find){
                        observer.disconnect();
                        console.warn('等待元素超时，未找到包含:', text);
                        reject()
                    }

                }, timeout);
            }
        })
    }

    function waitForElementRemoval(selector, callback) {
        return new Promise(resolve => {
            let elements = Array.from(document.querySelectorAll(selector));

            if (elements.length === 0) {
                resolve(); // 本来就没有元素
                callback();
                console.log(`元素${selector}已移除`)
                return;
            }

            const observer = new MutationObserver(() => {
                // 更新元素列表，只保留还在 DOM 的


                if (Array.from(document.querySelectorAll(selector)).length === 0) {
                    observer.disconnect();
                    callback();
                    console.log(`元素${selector}已移除`)
                    resolve(); // 所有元素都消失
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }

    function waitForNodeRemoval(element, callback) {
        return new Promise(resolve => {

            if (!element) {
                resolve(); // 本来就没有元素
                callback();
                console.log(`元素${element}已移除`)
                return;
            }

            const observer = new MutationObserver(() => {
                // 更新元素列表，只保留还在 DOM 的


                if (!document.contains(element)) {
                    observer.disconnect();
                    callback();
                    console.log(`元素${element}已移除`)
                    resolve(); // 所有元素都消失
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }


    async function enterSBC(title) {
        await waitForElementByText("h1", title, (element)=>{
            const ancestor = findAncestorWithClassContains(element, 'ut-sbc-set-tile-view');
            simulateMouseClick(ancestor, true);
        })
    }

    async function buttonClickByContent(textContent){
        await waitForElementByText("button", textContent, (element)=>{
            simulateMouseClick(element, true);
        })
    }

    async function spanClickByContent(textContent){
        await waitForElementByText("span", textContent, (element)=>{
            simulateMouseClick(element, true);
        })
    }

    async function divClickByContent(textContent){
        await waitForElementByText("div", textContent, (element)=>{
            simulateMouseClick(element, true);
        })
    }

    async function h1ClickByContent(textContent){
        await waitForElementByText("h1", textContent, (element)=>{
            simulateMouseClick(element, true);
        })
    }


    async function sendToStorage(){

        if(allPlayerRatingMatch((x)=> x > goldRange)){
            console.log("未分配球员均满足>"+ goldRange + ",触发全部发往仓库");
            await divClickByContent("ALL")
        }else if(ratingJudge((x)=> x > goldRange) > 0){
            console.log("未分配球员部分满足>"+ goldRange + ",触发部分发往仓库");
            let sendToStorageElement;
            await waitForElementByFuzzyText(".ut-image-button-control.filter-btn.fsu-storage div", '>', (element)=>{
                sendToStorageElement = element;
                simulateMouseClick(element, true);
            })
            await sleep(2000)
            await waitForNodeRemoval(sendToStorageElement, ()=>{

            });
        }else{
            console.log("无球员满足>"+ goldRange);
        }
    }

    async function elementClickBySelector(selector){
        await waitForElementBySelector(selector, (element)=>{
            simulateMouseClick(element, false);
        })
    }


    function findAncestorWithClassContains(element, classSubstring) {
        let current = element;
        while (current) {
            if (
                current.classList &&
                Array.from(current.classList).some(cls => cls.includes(classSubstring))
            ) {
                return current;
            }
            current = current.parentElement;
        }
        return null;
    }

    // 阵容补全(优先重复)
    function squadFillPreferRepeat(){
        return createMachine({
            id: 'squadFillPreferRepeat',
            initial: 'clicksquadFillPreferRepeat',
            states: {
                clicksquadFillPreferRepeat: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('阵容补全(优先重复)')),
                        onDone: 'confirm',
                        onError: 'clicksquadFillPreferRepeat'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('确定')),
                        onDone: 'done',
                        onError: 'confirm'
                    }
                },
                done: {
                    type: 'final'
                }
            }
        });

    }

    // 一件填充(优先重复)
    function oneKeyFillPreferRepeat(){
        return createMachine({
            id: 'oneKeyFillPreferRepeat',
            initial: 'clickOnekeyFillPreferRepeat',
            states: {
                clickOnekeyFillPreferRepeat: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('一键填充(优先重复)')),
                        onDone: 'done',
                        onError: 'clickOnekeyFillPreferRepeat'
                    }
                },
                done: {
                    type: 'final'
                }
            }
        });

    }

    async function sbcSubmit(){
        await elementClickBySelector(".ut-squad-tab-button-control.actionTab.right.call-to-action:not(.disabled)")
    }

    function back89(){
        enterSBC("总评 89 阵容变异");
        buttonClickByContent('一键填充(优先重复)')
        buttonClickByContent('提交')
    }

    function addTotw(){
        return createMachine({
            id: 'addTotw',
            initial: 'clickSquadSlot',
            states: {
                clickSquadSlot: {
                    invoke: {
                        src: fromPromise(() => elementClickBySelector(".ut-squad-slot-view:has(.empty)")),
                        onDone: 'clickAddTotwButton',
                        onError: 'clickSquadSlot'
                    }
                },
                clickAddTotwButton: {
                    invoke: {
                        src: fromPromise(() => spanClickByContent('添加 任意 TOTS 或 TOTW')),
                        onDone: 'addPlayerPlusButton',
                        onError: 'clickSquadSlot'
                    }
                },
                addPlayerPlusButton: {
                    invoke: {
                        src: fromPromise(() => elementClickBySelector(".ut-image-button-control.btnAction.add")),
                        onDone: 'initRightPannel1',
                        onError: 'clickAddTotwButton'
                    }
                },
                initRightPannel1: {
                    invoke: {
                        src: fromPromise(() => elementClickBySelector(".ui-layout-right .ut-navigation-button-control")),
                        onDone: 'initRightPannel2',
                        onError: 'initRightPannel1'
                    }
                },
                initRightPannel2: {
                    invoke: {
                        src: fromPromise(() => elementClickBySelector(".ui-layout-right .ut-navigation-button-control")),
                        onDone: 'done',
                        onError: 'initRightPannel2'
                    }
                },
                done: {
                    type: 'final'
                }
            }
        });
    }

    function squardFillSbc(name){
        return createMachine({
            id: 'squardFillSbc',
            initial: 'enterSBCTab',
            states: {
                enterSBCTab: {
                    invoke: {
                        src: fromPromise(() => enterTab('SBC')),
                        onDone: 'enterAllCategory',
                        onError: 'enterSBCTab'
                    }
                },
                enterAllCategory:{
                    invoke: {
                        src: fromPromise(() => buttonClickByContent("全部")),
                        onDone: 'enterSBC',
                        onError: 'enterAllCategory'
                    }
                },
                enterSBC: {
                    invoke: {
                        src: fromPromise(() => enterSBC(name)),
                        onDone: 'squadFill',
                        onError: 'enterSBC'
                    }
                },
                waitOperatable: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-squad-overview.ui-layout-left",()=>{}, 10000)),
                        onDone: 'squadFill',
                        onError: 'enterSBC'
                    }
                },
                squadFill: {
                    invoke: {
                        src: squadFillPreferRepeat(),
                        onDone: 'submit',
                        onError: 'squadFill'
                    }
                },
                submit: {
                    invoke: {
                        src: fromPromise(() => sbcSubmit()),
                        onDone: 'confirm',
                        onError: 'submit'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('领取奖励')),
                        onDone: 'done',
                        onError: 'confirm'
                    }
                },
                done: {
                    type: 'final',
                    entry: () => console.log(name + 'SBC完成！')
                }
            }
        });
    }



    function onekeyFillSbc(name){
        return createMachine({
            id: 'onekeyFillSbc',
            initial: 'enterSBCTab',
            states: {
                enterSBCTab: {
                    invoke: {
                        src: fromPromise(() => enterTab('SBC')),
                        onDone: 'enterAllCategory',
                        onError: 'enterSBCTab'
                    }
                },
                enterAllCategory:{
                    invoke: {
                        src: fromPromise(() => buttonClickByContent("全部")),
                        onDone: 'enterSBC',
                        onError: 'enterAllCategory'
                    }
                },
                enterSBC: {
                    invoke: {
                        src: fromPromise(() => enterSBC(name)),
                        onDone: 'waitOperatable',
                        onError: 'enterSBC'
                    }
                },
                waitOperatable: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-squad-overview.ui-layout-left",()=>{}, 10000)),
                        onDone: 'oneKeyFill',
                        onError: 'enterSBC'
                    }
                },
                oneKeyFill: {
                    invoke: {
                        src: oneKeyFillPreferRepeat(),
                        onDone: 'submit',
                        onError: 'oneKeyFill'
                    }
                },
                submit: {
                    invoke: {
                        src: fromPromise(() => sbcSubmit()),
                        onDone: 'confirm',
                        onError: 'submit'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('领取奖励')),
                        onDone: 'done',
                        onError: 'confirm'
                    }
                },
                done: {
                    type: 'final',
                    entry: () => console.log(name + 'SBC完成！')
                }
            }
        });
    }

    function rollback89(){
        return onekeyFillSbc("总评 89 阵容变异")
    }

    function totw84(){
        return squardFillSbc("84+ TOTW 升级")
    }



    function ten84(){
        return createMachine({
            id: 'ten84',
            initial: 'enterSBCTab',
            states: {
                enterSBCTab: {
                    invoke: {
                        src: fromPromise(() => enterTab('SBC')),
                        onDone: 'enterSBC',
                        onError: 'enterSBCTab'
                    }
                },
                enterSBC: {
                    invoke: {
                        id: 'enterSBC',
                        src: fromPromise(() => enterSBC("10 名 84+ 升级")),
                        onDone: 'waitOperatable',
                        onError: 'enterSBC'
                    }
                },
                waitOperatable: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-squad-overview.ui-layout-left",()=>{})),
                        onDone: 'addTotw',
                        onError: 'enterSBC'
                    }
                },
                addTotw: {
                    invoke: {
                        src: addTotw(),
                        onDone: 'fillSquad',
                        onError: 'addTotw'
                    }
                },
                fillSquad: {
                    invoke: {
                        src: squadFillPreferRepeat(),
                        onDone: 'submit',
                        onError: 'fillSquad'
                    }
                },
                submit: {
                    invoke: {
                        id: 'submit',
                        src: fromPromise(() => sbcSubmit()),
                        onDone: 'confirm',
                        onError: 'submit'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('领取奖励')),
                        onDone: 'done',
                        onError: 'confirm'
                    }
                },
                done: {
                    type: 'final',
                    entry: () => console.log('84x10流程完成！')
                }
            }
        });
    }

    async function sbcConditionMatch(conditionName){
        let element = null;
        await waitForElementByText("li", conditionName,(e) => {
            element = e;
        })
        if(!element.classList.contains('complete')){
            console.log(conditionName + "条件未满足");
            throw new Error(conditionName + "条件未满足");
        }else{
            console.log(conditionName + "条件满足");
        }
    }

    function ten85(){
        return createMachine({
            id: 'ten84',
            initial: 'enterSBCTab',
            states: {
                enterSBCTab: {
                    invoke: {
                        src: fromPromise(() => enterTab('SBC')),
                        onDone: 'enterSBC',
                        onError: 'enterSBCTab'
                    }
                },
                enterSBC: {
                    invoke: {
                        id: 'enterSBC',
                        src: fromPromise(() => enterSBC("10 名 85+ 升级")),
                        onDone: 'waitOperatable',
                        onError: 'enterSBC'
                    }
                },
                waitOperatable: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-squad-overview.ui-layout-left",()=>{})),
                        onDone: 'repeatPlayerFill',
                        onError: 'enterSBC'
                    }
                },
                repeatPlayerFill: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent("重复球员填充阵容")),
                        onDone: 'wait',
                        onError: 'repeatPlayerFill'
                    }
                },
                wait: {
                    invoke: {
                        src: fromPromise(() => sleep("2000")),
                        onDone: 'checkTotwsMatch',
                        onError: 'wait'
                    }
                },
                checkTotwsMatch: {
                    invoke: {
                        src: fromPromise(() => sbcConditionMatch("任意 TOTS 或 TOTW: 最少 1 名球员")),
                        onDone: 'fillSquad',
                        onError: 'addTotw'
                    }
                },
                addTotw: {
                    invoke: {
                        src: addTotw(),
                        onDone: 'fillSquad',
                        onError: 'addTotw'
                    }
                },
                fillSquad: {
                    invoke: {
                        src: squadFillPreferRepeat(),
                        onDone: 'submit',
                        onError: 'fillSquad'
                    }
                },
                submit: {
                    invoke: {
                        id: 'submit',
                        src: fromPromise(() => sbcSubmit()),
                        onDone: 'confirm',
                        onError: 'submit'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(() => buttonClickByContent('领取奖励')),
                        onDone: 'done',
                        onError: 'confirm'
                    }
                },
                done: {
                    type: 'final',
                    entry: () => console.log('85x10流程完成！')
                }
            }
        });
    }

    async function openPack(packName){
        await waitForElementByText("span", packName, (element => {
            const ancestor = element.closest('.ut-store-pack-details-view.is-untradeable');
            if (ancestor) {
                const openButton = ancestor.querySelector('.currency:not(.fsu-bulkopen).call-to-action');
                simulateMouseClick(openButton, false)
            }
        }))
    }

    function ratingSituation(){

        const elements = document.querySelectorAll('.listFUTItem .rating');
        const ratings = Array.from(elements).map(el => Number(el.textContent.trim()));
        return ratings
    }

    async function check99() {
        await waitForElementBySelector(".listFUTItem .rating", ()=>{
            const elements = document.querySelectorAll('.listFUTItem .rating');

            elements.forEach(el => {
                const rating = Number(el.textContent.trim());
                if (rating > 97) {
                    console.log(rating);
                    // 找祖先 .entityContainer
                    const container = el.closest('.entityContainer');
                    if (container) {
                        // 找孙元素 .name
                        const nameDiv = container.querySelector('.name');
                        if (nameDiv) {
                            const name = nameDiv.textContent.trim();
                            const result = `${name}(${rating})`;
                            console.log(result);
                            // 插入到数组末尾
                            if (Array.isArray(easy99Result)) {
                                easy99Result.push(result);
                                updateEasy99Result(); // 更新显示
                            } else {
                                console.warn("easy99Result 未定义或不是数组");
                            }
                        }
                    }
                }
            });

        })
    }

    async function sendToClub(){
        await elementClickBySelector(".ut-image-button-control.filter-btn.fsu-club")
    }


    function qsAll(){
        return createMachine({
            id: 'qsAll',
            initial: 'clickEllipsis',
            states: {
                clickEllipsis: {
                    invoke: {
                        src: fromPromise(()=>elementClickBySelector('.sectioned-item-list.storage-duplicates .ut-image-button-control.ellipsis-btn')),
                        onDone:  'qs',
                        onError: 'clickEllipsis'
                    }
                },
                qs: {
                    invoke: {
                        src: fromPromise(()=>spanClickByContent('以 0 快速出售不可交易物品')),
                        onDone:  'confirm',
                        onError: 'qs'
                    }
                },
                confirm: {
                    invoke: {
                        src: fromPromise(()=>buttonClickByContent('确定')),
                        onDone:  'done',
                        onError: 'confirm'
                    }
                },
                done :{
                    type: 'final'
                }
            }
        })
    }

    function enterTab(tabName){
        buttonClickByContent(tabName)
    }


    function dealUnAssignedThing(){
        return createMachine({
            id: 'dealUnAssignedThing',
            initial: 'pageCheck',
            states: {
                pageCheck: {
                    invoke: {
                        src: fromPromise(()=>waitForElementBySelector('.ut-unassigned-view.ui-layout-left',()=>{})),
                        onDone:  'sendToClub',
                        onError: 'enterStore'
                    }
                },
                enterStore: {
                    invoke: {
                        src: fromPromise(()=>enterTab('商店')),
                        onDone:  'enterUnassigned',
                        onError: 'enterStore'
                    }
                },
                enterUnassigned: {
                    invoke: {
                        src: fromPromise(()=>elementClickBySelector('.ut-unassigned-tile-view')),
                        onDone: 'waitSendToClub',
                        onError: 'done'
                    }
                },
                waitSendToClub: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-image-button-control.filter-btn.fsu-club",()=>{})),
                        onDone: 'sendToClub',
                        onError: 'qsAll'
                    }
                },
                sendToClub: {
                    invoke: {
                        src: fromPromise(()=>sendToClub()),
                        onDone: 'waitSendToClubEnd',
                        onError: 'waitSendToClubEnd'
                    }
                },
                waitSendToClubEnd: {
                    invoke: {
                        src: fromPromise(() => waitForElementRemoval(".sectioned-item-list:not(.fsu-screenshot):not(.storage-duplicates)",()=>{})),
                        onDone: 'wait',
                        onError: 'sendToClub'
                    }
                },
                wait: {
                    invoke: {
                        src: fromPromise(() => sleep(2000)),
                        onDone: 'pageCheck2',
                        onError: 'pageCheck2'
                    }
                },
                pageCheck2: {
                    invoke: {
                        src: fromPromise(()=>waitForElementBySelector('.ut-unassigned-view.ui-layout-left',()=>{})),
                        onDone:  'waitSendToStorage',
                        onError: 'done'
                    }
                },
                waitSendToStorage: {
                    invoke: {
                        src: fromPromise(() => waitForElementBySelector(".ut-image-button-control.filter-btn.fsu-storage",()=>{})),
                        onDone: 'sendToStorage',
                        onError: 'qsAll'
                    }
                },
                sendToStorage: {
                    invoke: {
                        src: fromPromise(()=>sendToStorage()),
                        onDone: 'waitQsAll',
                        onError: 'waitQsAll'
                    }
                },
                waitQsAll: {
                    invoke: {
                        src: fromPromise(()=>waitForElementRemoval(".ut-click-shield.showing", ()=>{})),
                        onDone: 'qsAll',
                        onError: 'sendToStorage'
                    }
                },
                qsAll: {
                    invoke: {
                        src: qsAll(),
                        onDone: 'done',
                        onError: 'done'
                    }
                },
                done :{
                    type: 'final'
                }
            }
        })
    }



    function openPackMachine(name){
        return createMachine({
            id: 'openTotw84',
            initial: 'enterStore',
            states: {
                pageCheck: {
                    invoke: {
                        src: fromPromise(()=>waitForElementBySelector('.ut-store-hub-view .ea-filter-bar-view')),
                        onDone:  'open',
                        onError: 'enterStore'
                    }
                },
                enterStore: {
                    invoke: {
                        src: fromPromise(()=>enterTab('商店')),
                        onDone:  'enterPack',
                        onError: 'enterStore'
                    }
                },
                enterPack: {
                    invoke: {
                        src: fromPromise(()=>h1ClickByContent('组合包')),
                        onDone: 'open',
                        onError: 'enterPack'
                    }
                },
                open: {
                    invoke: {
                        src: fromPromise(()=>openPack(name)),
                        onDone: 'check99AndRecord',
                        onError: 'open'
                    }
                },
                check99AndRecord: {
                    invoke: {
                        src: fromPromise(()=>check99()),
                        onDone: 'sendToClub',
                        onError: 'check99AndRecord'
                    }
                },
                sendToClub: {
                    invoke: {
                        src: fromPromise(()=>sendToClub()),
                        onDone: 'done',
                        onError: 'done'
                    }
                },
                done :{
                    type: 'final'
                }
            }
        })
    }

    async function checkPlayerRemain(){
        await waitForElementBySelector('.ut-store-hub-view', ()=>{
            console.log("球员已全部处理完毕")
        })

    }


    function ratingJudge(opr){
        const rs = ratingSituation();
        const count = rs.filter(x => opr(x)).length
        console.log(`符合条件的球员数量${count}`)
        return count;
    }

    function allPlayerRatingMatch(opr){
        const rs = ratingSituation();
        const allEven = rs.every(num => opr(num));
        return allEven;
    }

    function easy99V2(){
        return createMachine({
            id: 'easy99V2',
            initial: 'open50',
            states: {
                open50: {
                    invoke: {
                        src: openPackMachine("50 名球员组合包"),
                        onDone: 'dealUnAssignedThing',
                        onError: 'open50'
                    }
                },
                dealUnAssignedThing: {
                    invoke: {
                        src: dealUnAssignedThing(),
                        onDone: 'totw84',
                        onError: 'dealUnAssignedThing'
                    }
                },
                totw84: {
                    invoke: {
                        src: totw84(),
                        onDone: 'openTotw84',
                        onError: 'totw84'
                    }
                },
                openTotw84: {
                    invoke: {
                        src: openPackMachine("84+ TOTW 1-30 球员组合包"),
                        onDone: 'openTen85',
                        onError: 'openTen85'
                    }
                },
                openTen85: {
                    invoke: {
                        src: openPackMachine("10 名 85+ 稀有黄金球员组合包"),
                        onDone: 'ratingJudge',
                        onError: 'openTen85'
                    }
                },
                ratingJudge: {
                    always: [
                        {
                            guard: () => ratingJudge((x)=>x>=89) > 4,
                            target: 'rollback89ThanTen85'
                        },
                        {
                            target: 'ten85ThanRollback89'
                        }]
                },
                rollback89ThanTen85: {
                    invoke: {
                        src: rollback89(),
                        onDone: 'thanTen85',
                        onError: 'rollback89ThanTen85'
                    }
                },
                thanTen85: {
                    invoke: {
                        src: ten85(),
                        onDone: 'finalDealUnAssignedThing',
                        onError: 'thanTen85'
                    }
                },
                ten85ThanRollback89: {
                    invoke: {
                        src: ten85(),
                        onDone: 'thanRollback89',
                        onError: 'ten85ThanRollback89'
                    }
                },
                thanRollback89: {
                    invoke: {
                        src: rollback89(),
                        onDone: 'finalDealUnAssignedThing',
                        onError: 'thanRollback89'
                    }
                },
                finalDealUnAssignedThing: {
                    invoke: {
                        src: dealUnAssignedThing(),
                        onDone: 'done',
                        onError: 'finalDealUnAssignedThing'
                    }
                },
                done: {
                    after: {
                        3000: "open50"
                    },
                    entry: () => console.log('已完成一轮自动滚卡')
                }
            }
        });

    }


    function easy99(){
        return createMachine({
            id: 'easy99',
            initial: 'open50',
            states: {
                open50: {
                    invoke: {
                        src: openPackMachine("50 名球员组合包"),
                        onDone: 'checkPlayerRemain',
                        onError: 'open50'
                    }
                },
                checkPlayerRemain: {
                    invoke: {
                        src: fromPromise(()=>checkPlayerRemain()),
                        onDone: 'rollback89',
                        onError: 'ratingJudge'
                    }
                },
                ratingJudge: {
                    always: [
                        {
                            guard: () => ratingJudge((x)=>x>=89) >= 2,
                            target: 'rollback89'
                        },
                        {
                            target: 'totw84'
                        }]
                },
                rollback89: {
                    invoke: {
                        src: rollback89(),
                        onDone: 'totw84',
                        onError: 'rollback89'
                    }
                },
                totw84: {
                    invoke: {
                        src: totw84(),
                        onDone: 'ten84',
                        onError: 'totw84'
                    }
                },
                ten84: {
                    invoke: {
                        src: ten84(),
                        onDone: 'dealUnAssignedThing',
                        onError: 'ten84'
                    }
                },
                dealUnAssignedThing: {
                    invoke: {
                        src: dealUnAssignedThing(),
                        onDone: 'openTotw84',
                        onError: 'dealUnAssignedThing'
                    }
                },
                openTotw84: {
                    invoke: {
                        src: openPackMachine("84+ TOTW 1-30 球员组合包"),
                        onDone: 'openTen84',
                        onError: 'openTen84'
                    }
                },
                openTen84: {
                    invoke: {
                        src: openPackMachine("10 名 84+ 稀有黄金球员组合包"),
                        onDone: 'finalDealUnAssignedThing',
                        onError: 'openTen84'
                    }
                },
                finalDealUnAssignedThing: {
                    invoke: {
                        src: dealUnAssignedThing(),
                        onDone: 'prepareRollback89',
                        onError: 'finalDealUnAssignedThing'
                    }
                },
                prepareRollback89: {
                    invoke: {
                        src: rollback89(),
                        onDone: 'done',
                        onError: 'prepareRollback89'
                    }
                },
                done: {
                    after: {
                        1000: "open50"
                    },
                    entry: () => console.log('已完成一轮自动滚卡')
                }
            }
        });

    }
    function start99(){
        const machine = easy99V2();
        const service = createActor(machine);

        // 订阅状态变化
        service.subscribe(state => {
            console.log(`当前状态: ${state.value}`);
        });

        // 启动
        service.start();
        autoRollService = service
        // qsAll();
    }

    function stop99(){
        autoRollService.stop()
    }



    function buttonInit(){
        if (document.getElementById('autoRoll')) return;
        const targetDiv = document.querySelector('body.futweb');
        if (!targetDiv) {
            return;
        }

        const arrayBox = document.createElement('div');
        arrayBox.id = "easy99Result";
        arrayBox.style.position = 'fixed';
        arrayBox.style.right = '20px';
        arrayBox.style.bottom = '190px';
        arrayBox.style.zIndex = 9999;
        arrayBox.style.width = '200px';
        arrayBox.style.height = '100px';
        arrayBox.style.overflowY = 'auto';
        arrayBox.style.padding = '10px';
        arrayBox.style.backgroundColor = '#fff';
        arrayBox.style.color = '#000';
        arrayBox.style.border = '1px solid #ccc';
        arrayBox.style.borderRadius = '5px';
        arrayBox.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
        arrayBox.style.fontSize = '14px';
        arrayBox.style.whiteSpace = 'pre-line'; // 保证换行
        easy99ResultDiv = arrayBox;

        // 创建标题
        const inputLabel = document.createElement('label');
        inputLabel.textContent = "黄金球员范围";
        inputLabel.htmlFor = "myInputBox"; // 绑定输入框
        inputLabel.style.position = 'fixed';
        inputLabel.style.right = '20px';
        inputLabel.style.bottom = '150px'; // 比输入框更靠上
        inputLabel.style.zIndex = 9999;
        inputLabel.style.padding = '5px 10px';
        inputLabel.style.backgroundColor = '#007bff';
        inputLabel.style.color = '#fff';
        inputLabel.style.borderRadius = '5px 5px 0 0';
        inputLabel.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
        inputLabel.style.fontSize = '14px';

        const inputBox = document.createElement('input');
        inputBox.id = "goldRangeInput";
        inputBox.type = "number";
        inputBox.min = 1;
        inputBox.max = 99;
        inputBox.value = goldRange;
        inputBox.style.width = '150px';
        inputBox.placeholder = "请保证与fsu黄金球员范围相同";
        inputBox.style.position = 'fixed';
        inputBox.style.right = '20px';
        inputBox.style.bottom = '110px'; // 比按钮更靠上
        inputBox.style.zIndex = 9999;
        inputBox.style.padding = '10px 15px';
        inputBox.style.border = 'none';
        inputBox.style.borderRadius = '5px';
        inputBox.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
        inputBox.style.outline = 'none';

        // 输入事件
        inputBox.addEventListener('blur', (e) => {
            const newVal = e.target.value.trim();

            // 条件 1：为空则不更新
            if (!newVal) {
                console.log("输入为空，忽略更新");
                inputBox.value = goldRange; // 恢复旧值
                return;
            }

            // 正常更新
            goldRange = newVal;
            console.log("输入框值更新:", goldRange);
        });

        // 创建按钮
        const autoRollBtn = document.createElement('button');
        autoRollBtn.id = "autoRoll"
        autoRollBtn.textContent = '自动滚卡';
        autoRollBtn.style.position = 'fixed';
        autoRollBtn.style.right = '20px';
        autoRollBtn.style.bottom = '60px';
        autoRollBtn.style.zIndex = 9999;
        autoRollBtn.style.padding = '10px 15px';
        autoRollBtn.style.backgroundColor = '#007bff';
        autoRollBtn.style.color = '#fff';
        autoRollBtn.style.border = 'none';
        autoRollBtn.style.borderRadius = '5px';
        autoRollBtn.style.cursor = 'pointer';
        autoRollBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';

        const stopBtn = document.createElement('button');
        stopBtn.id = "stopAuto"
        stopBtn.textContent = '暂停';
        stopBtn.style.position = 'fixed';
        stopBtn.style.right = '20px';
        stopBtn.style.bottom = '10px';
        stopBtn.style.zIndex = 9999;
        stopBtn.style.padding = '10px 15px';
        stopBtn.style.backgroundColor = '#007bff';
        stopBtn.style.color = '#fff';
        stopBtn.style.border = 'none';
        stopBtn.style.borderRadius = '5px';
        stopBtn.style.cursor = 'pointer';
        stopBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';

        // 按钮点击事件
        autoRollBtn.addEventListener('click', start99);
        stopBtn.addEventListener('click', stop99);

        targetDiv.insertBefore(arrayBox, targetDiv.nextSibling);
        targetDiv.insertBefore(inputLabel, targetDiv.nextSibling);
        targetDiv.insertBefore(inputBox, targetDiv.nextSibling);
        targetDiv.insertBefore(autoRollBtn, targetDiv.nextSibling);
        targetDiv.insertBefore(stopBtn, targetDiv.nextSibling);

        updateEasy99Result();
    }

    // 渲染数组的函数
    function updateEasy99Result() {
        console.log(easy99ResultDiv);
        if (typeof easy99Result === "undefined" || !Array.isArray(easy99Result)) {
            easy99ResultDiv.textContent = "还没看到98、99卡 :(";
            return;
        }
        easy99ResultDiv.textContent = easy99Result.join("\n") || "还没看到98、99卡 :(";
    }

    function simulateMouseClick(element, bubbles) {
        // ['mouseenter','mousedown', 'mouseup', 'click'].forEach(eventType => {
        //     const event = new MouseEvent(eventType, {
        //         bubbles: bubbkes,
        //         cancelable: true,
        //         buttons: 1
        //     });
        //     element.dispatchEvent(event);
        // });
        // console.log(element,'mock click')

        ["mouseover", "mouseenter", "mousedown", "mouseup", "click"].forEach(eventType => {
            var clickEvent = document.createEvent('MouseEvents');
            clickEvent.initEvent(eventType, bubbles, true);
            element.dispatchEvent(clickEvent);
        });
    }


    // 监听整个body的子树变化
    const observer = new MutationObserver((mutationsList, observer) => {
        // 你可以加逻辑判断哪些变化需要处理，这里简单调用
        buttonInit();

    });

    observer.observe(document.body, { childList: true, subtree: true });


})();
