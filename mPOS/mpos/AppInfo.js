const App = {
    data() {
        return {
            appName: "mPOS行動收單業務",
            datas: [
                {
                    supSystem: 'iOS',
                    env: 'UAT',
                    appVersion: 'version 2.7.10',
                    checkValue: '20261112',
                    ticketNumber: 'M2026133 - R115238',
                    changeLog: 'APP修改JB邏輯<br>',
                    download: 'itms-services://?action=download-manifest&url=https://dxcncccteam.github.io/mPOS/mpos/manifest-uat_1.plist',
                },
                {
                    supSystem: 'iOS',
                    env: 'UAT',
                    appVersion: 'version 2.7.9',
                    checkValue: '20261103',
                    ticketNumber: 'INT115174',
                    changeLog: 'TWCA憑證緊急更換<br>',
                    download: 'itms-services://?action=download-manifest&url=https://dxcncccteam.github.io/mPOS/mpos/manifest-uat.plist',
                },
                {
                    supSystem: 'iOS',
                    env: 'UAT(prod FCM)',
                    appVersion: 'version 2.7.10',
                    checkValue: '20261223',
                    ticketNumber: 'M2026041 - R115080',
                    changeLog: 'mPOS 修改推播套件<br>',
                    download: 'itms-services://?action=download-manifest&url=https://dxcncccteam.github.io/mPOS/mpos/manifest-uat-prodfcm.plist',
                },
                {
                    supSystem: 'Android',
                    env: 'UAT',
                    appVersion: 'version 2.8.4',
                    checkValue: '20261111162034',
                    ticketNumber: 'M2026041 - R115080',
                    changeLog: 'mPOS 修改推播套件<br>',
                    download: 'https://drive.google.com/file/d/1GZanP9Qye7khhj1oUGvJSejXjH7CGcvI/view?usp=sharing',
                },
                {
                    supSystem: 'Android',
                    env: 'UAT',
                    appVersion: 'version 2.8.3',
                    checkValue: '20261103092048',
                    ticketNumber: 'INT115174',
                    changeLog: 'TWCA憑證緊急更換<br>',
                    download: 'https://drive.google.com/file/d/19WxKrmBCN512SxpC6IqJ55vlbMmU7ndT/view?usp=sharing',
                },
                {
                    supSystem: 'iOS',
                    env: 'SIT',
                    appVersion: 'version 2.7.8',
                    checkValue: '2026/12/22',
                    ticketNumber: 'M2026133 - R115238',
                    changeLog: 'APP修改JB邏輯<br>',
                    download: 'itms-services://?action=download-manifest&url=https://dxcncccteam.github.io/mPOS/mpos/manifest-sit.plist',
                },
                {
                    supSystem: 'Android',
                    env: 'SIT',
                    appVersion: 'version 2.8.4',
                    checkValue: '2026/12/28(136)',
                    ticketNumber: 'SIT (70dc30f)',
                    changeLog: 'sonatype 弱點處理進度<br>',
                    download: 'https://drive.google.com/file/d/1XKtfVRq9YZgMca80VFYZZD_3l3Ofh4F_/view?usp=sharing',
                },
                {
                    supSystem: 'Android',
                    env: 'SIT',
                    appVersion: 'version 2.8.3',
                    checkValue: '2026/11/04(136)',
                    ticketNumber: 'INT115174',
                    changeLog: 'TWCA憑證緊急更換<br>',
                    download: 'https://drive.google.com/file/d/1LCPfkV6GVaAh2XWDWjVVhmh047tDPAg_/view?usp=sharing',
                },
                
            ]
        }
    }
}
