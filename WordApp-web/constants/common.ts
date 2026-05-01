export const PASSWORD_LOGIN_TEXTS = {
	boardTitle: '单词APP / 登录页',
	brandPill: '每日 20 词',
	streakTitle: '7天连续',
	streakDesc: '待学 20 词',
	heroTitle: '欢迎回来',
	heroDesc: '继续今天的单词计划，登录后同步你的词库、收藏和打卡记录。',
	formEyebrow: '账号登录',
	formTitle: '登录你的学习账号',
	formDesc: '支持手机号或邮箱登录，登录后继续上次学习进度。',
	accountPlaceholder: '手机号 / 邮箱',
	passwordPlaceholder: '密码',
	forgetPasswordLabel: '忘记密码？',
	submitLabel: '登录',
	codeLoginLabel: '验证码登录',
	signupPrefix: '还没有账号？',
	signupAction: '立即注册',
	chipSync: '云端同步',
	chipReminder: '学习提醒',
	chipBackup: '词库备份',
	invalidAccountToast: '请输入正确的手机号或邮箱',
	invalidPasswordToast: '请输入 6-20 位密码',
	loginSuccessToast: '登录成功',
	forgetPasswordToast: '请使用验证码登录找回密码'
}

export const PHONE_LOGIN_TEXTS = {
	boardTitle: '单词APP / 验证码登录页',
	brandPill: '手机号秒登录',
	streakTitle: '1分钟完成',
	streakDesc: '短信安全验证',
	heroTitle: '快速验证',
	heroDesc: '输入手机号并获取验证码，30 秒内完成验证即可继续今天的学习任务。',
	formEyebrow: '验证码登录',
	formTitle: '输入验证码登录',
	formDesc: '验证码将发送到你的注册手机号，未注册号码将自动创建体验账号。',
	phonePlaceholder: '手机号',
	codePlaceholder: '验证码',
	sendCodeLabel: '发送验证码',
	submitLabel: '验证并登录',
	passwordLoginLabel: '使用密码登录',
	signupPrefix: '首次使用？',
	signupAction: '自动创建账号',
	chipVerify: '短信验证',
	chipAutoCreate: '自动建档',
	chipSafe: '安全快捷',
	invalidPhoneToast: '请输入正确的手机号',
	invalidCodeToast: '请输入 6 位验证码',
	codeSentToast: '验证码已发送',
	loginSuccessToast: '验证成功',
	defaultResendHint: '未收到可 60s 后重新发送'
}

export const REGISTER_TEXTS = {
	boardTitle: '单词APP / 注册页',
	brandPill: '开始你的词库',
	streakTitle: '首周目标',
	streakDesc: '解锁 140 词',
	heroTitle: '创建账号',
	heroDesc: '注册后即可保存学习进度、收藏生词，并开启每日提醒。',
	formEyebrow: '新用户注册',
	formTitle: '30 秒开启单词计划',
	formDesc: '填写基础信息后即可创建账号，随后可以继续完善学习偏好。',
	nicknamePlaceholder: '昵称',
	phonePlaceholder: '手机号',
	passwordPlaceholder: '密码',
	submitLabel: '创建账号',
	loginPrefix: '已有账号？',
	loginAction: '立即登录',
	invalidNicknameToast: '请输入 2-12 位昵称',
	invalidPhoneToast: '请输入正确的手机号',
	invalidPasswordToast: '请输入 6-20 位密码',
	registerSuccessToast: '账号创建成功'
}

export const RESET_PASSWORD_TEXTS = {
	boardTitle: '单词APP / 重置密码页',
	brandPill: '账号安全验证',
	streakTitle: '仅需 3 步',
	streakDesc: '验证后重设密码',
	heroTitle: '重置密码',
	heroDesc: '先验证你的手机号，再设置新的登录密码，完成后即可重新进入词库。',
	formEyebrow: '找回密码',
	formTitle: '验证身份并设置新密码',
	formDesc: '验证码会发送到你的绑定手机号，新密码建议至少 8 位并包含字母或数字。',
	phonePlaceholder: '手机号',
	codePlaceholder: '验证码',
	newPasswordPlaceholder: '新密码',
	defaultResendHint: '验证码 60s 内有效',
	sendCodeLabel: '发送验证码',
	submitLabel: '更新密码',
	loginPrefix: '记起密码了？',
	loginAction: '返回登录',
	invalidPhoneToast: '请输入正确的手机号',
	invalidCodeToast: '请输入 6 位验证码',
	invalidPasswordToast: '请输入 8-20 位且包含字母和数字的新密码',
	codeSentToast: '验证码已发送',
	resetSuccessToast: '密码已更新'
}

export const RESET_SUCCESS_TEXTS = {
	boardTitle: '单词APP / 重置成功页',
	brandPill: '密码已安全更新',
	streakTitle: '同步完成',
	streakDesc: '可重新登录使用',
	heroTitle: '更新成功',
	heroDesc: '你的登录密码已经更新完成。使用新密码登录后，可继续今天的学习任务与同步记录。',
	cardEyebrow: '结果确认',
	cardTitle: '密码已更新完成',
	cardDesc: '建议立即返回登录，并在新设备首次登录后检查账号安全设置。',
	successMark: '✓',
	points: [
		'学习记录已保留，无需重新配置词库',
		'新密码将在下次登录时立即生效',
		'如非本人操作，建议稍后修改账号安全项'
	],
	loginButtonLabel: '返回登录',
	codeLoginPrefix: '下次可直接使用',
	codeLoginAction: '验证码登录'
}

export const STUDY_HOME_TEXTS = {
	boardTitle: '单词APP / 学习首页',
	dateText: '周六，5月18日',
	greeting: '晚上好，继续背单词',
	levelText: 'Lv.5',
	developingSuffix: '开发中',
	streakLabel: '7天学习',
	summaryTitle: '今晚目标 20 词',
	summaryDesc: '已完成 12 个，还差 8 个。',
	summaryProgress: '60%',
	stats: [
		{
			key: 'learned',
			label: '新词',
			value: '12',
			dotColor: '#6750A4'
		},
		{
			key: 'accuracy',
			label: '正确率',
			value: '89%',
			dotColor: '#4D8BE8'
		},
		{
			key: 'reminder',
			label: '已开启',
			value: '21:00',
			dotColor: '#3C8A5B'
		}
	],
	continueTitle: '继续今日计划',
	continueDesc: '还差 8 个，预计 6 分钟完成。',
	continueBadge: '熟悉度 B+',
	continueProgressLabel: '今日进度 12 / 20',
	continueProgressValue: '60%',
	continueProgressPercent: 60,
	continueButton: '开始复习',
	recommendTitle: '推荐词卡',
	recommendAction: '查看全部',
	recommendCards: [
		{
			key: 'core',
			title: '核心高频',
			desc: '32 词待掌握',
			cardClass: 'study-home__recommend-card--gold'
		},
		{
			key: 'mistake',
			title: '易错回顾',
			desc: '14 词待复习',
			cardClass: 'study-home__recommend-card--mint'
		}
	],
	navItems: [
		{
			key: 'study',
			label: '学习',
			active: true
		},
		{
			key: 'vocab',
			label: '词库',
			active: false
		},
		{
			key: 'plan',
			label: '计划',
			active: false
		},
		{
			key: 'mine',
			label: '我的',
			active: false
		}
	]
}

export const STUDY_HOME_ENTRY_TEXTS = {
	boardTitle: '单词APP / 首页录入入口',
	headerLabel: '词库工具',
	title: '录入你的单词',
	levelText: 'Lv.6',
	summaryTag: '词库入口',
	summaryTitle: '录入单词',
	summaryDesc: '手动录入或粘贴短句，自动整理成学习卡。',
	summaryBadge: 'AI',
	developingSuffix: '开发中',
	entryToast: '录入页开发中',
	stats: [
		{
			key: 'added',
			value: '12',
			label: '今日新增',
			dotColor: '#6750a4'
		},
		{
			key: 'split',
			value: '短句',
			label: '自动拆词',
			dotColor: '#4d8be8'
		},
		{
			key: 'review',
			value: '4',
			label: '待复核',
			dotColor: '#3c8a5b'
		}
	],
	entryTitle: '录入新内容',
	entryDesc: '支持单词录入，也支持中文先翻英文再拆词。',
	entryBadge: 'Go',
	entryProgressPercent: 60,
	entryLeftLabel: '单词录入',
	entryRightLabel: '中译英拆词',
	entryButton: '去录入',
	sectionTitle: '常用入口',
	sectionLink: '查看词库',
	cards: [
		{
			key: 'manual',
			title: '录入单词',
			desc: '手动补充词义',
			cardClass: 'home-entry__quick-card--gold'
		},
		{
			key: 'translate',
			title: '中文转英文',
			desc: '翻译后自动拆词',
			cardClass: 'home-entry__quick-card--mint'
		}
	],
	navItems: [
		{
			key: 'study',
			label: '学习',
			active: false
		},
		{
			key: 'vocab',
			label: '词库',
			active: true
		},
		{
			key: 'plan',
			label: '计划',
			active: false
		},
		{
			key: 'mine',
			label: '我的',
			active: false
		}
	]
}

export const WORD_MANUAL_ENTRY_TEXTS = {
	boardTitle: '单词APP / 单词录入操作页',
	headerLabel: '单词录入',
	title: '手动创建',
	levelText: '录入',
	summaryTag: '手动模式',
	summaryTitle: '补全单词词卡',
	summaryDesc: '填写单词、音标和释义，再生成学习卡。',
	summaryBadge: '填写',
	formTitle: '单词信息',
	formDesc: '核心字段可直接编辑',
	formBadge: '手动',
	previewTitle: '词卡预览',
	previewAction: '查看例句',
	exampleModalTitle: '例句预览',
	exampleModalConfirmText: '知道了',
	placeholderWord: '输入单词',
	placeholderPhonetic: '输入音标',
	placeholderMeaning: '输入单词释义',
	fieldLabels: {
		word: '单词',
		phonetic: '音标',
		meaning: '释义'
	},
	defaultWord: 'abandon',
	defaultPhonetic: '/əˈbændən/',
	defaultMeaning: '放弃；舍弃',
	defaultSentence: 'They had to abandon the plan.',
	emptyWord: '未填写单词',
	emptyPhonetic: '/待补充/',
	emptyMeaning: '待补充释义',
	emptySentence: '输入单词后预览例句',
	previewMeaningPrefix: 'v.',
	stats: [
		{
			key: 'word',
			value: '单词',
			label: '必填',
			dotColor: '#6750a4'
		},
		{
			key: 'phonetic',
			value: '音标',
			label: '推荐',
			dotColor: '#4d8be8'
		},
		{
			key: 'meaning',
			value: '释义',
			label: '必填',
			dotColor: '#3c8a5b'
		}
	],
	actionButtons: {
		clear: '清空',
		draft: '保存草稿',
		generate: '生成词卡'
	},
	requiredToast: '请先填写单词和释义',
	clearToast: '已清空单词信息',
	draftToast: '草稿已保存',
	generateToast: '已生成词卡',
	restoreToast: '已恢复上次草稿'
}

export const PHRASE_MANUAL_ENTRY_TEXTS = {
	boardTitle: '单词APP / 短语录入操作页',
	headerLabel: '短语录入',
	title: '录入短语',
	levelText: '短语',
	summaryTag: '短语模式',
	summaryTitle: '输入短语表达',
	summaryDesc: '固定搭配和场景短语都可录入。',
	summaryBadge: '拆解',
	formTitle: '短语内容',
	formDesc: '支持固定搭配与场景表达',
	formBadge: '短语',
	previewTitle: '拆词预览',
	previewAction: '切换策略',
	exampleModalTitle: '拆词策略',
	exampleModalConfirmText: '知道了',
	placeholderPhrase: '输入短语',
	placeholderScene: '输入场景',
	placeholderStrategy: '输入录入策略',
	fieldLabels: {
		phrase: '短语',
		scene: '场景',
		strategy: '录入策略'
	},
	defaultPhrase: 'in advance',
	defaultScene: '时间',
	defaultStrategy: '整句 + 核心词',
	defaultSentence: 'Please let me know in advance.',
	emptyPhrase: '未填写短语',
	emptyScene: '未填写场景',
	emptyStrategy: '待补充策略',
	emptyCoreWord: '待生成',
	stats: [
		{
			key: 'phrase',
			value: '短语',
			label: '必填',
			dotColor: '#6750a4'
		},
		{
			key: 'scene',
			value: '模式',
			label: '两者都要',
			dotColor: '#4d8be8'
		},
		{
			key: 'split',
			value: '拆词',
			label: '可编辑',
			dotColor: '#3c8a5b'
		}
	],
	actionButtons: {
		clear: '清空',
		draft: '保存草稿',
		generate: '智能拆词'
	},
	requiredToast: '请先填写短语和场景',
	clearToast: '已清空短语信息',
	draftToast: '草稿已保存',
	generateToast: '已生成拆词预览',
	restoreToast: '已恢复上次短语草稿'
}

export const WORD_VOCAB_ENTRY_TEXTS = {
	boardTitle: '单词APP / 词库录入页',
	headerLabel: '词库录入',
	title: '单词 / 短句',
	levelText: 'AI',
	summaryTag: '词库工具',
	summaryTitle: '添加你的词卡',
	summaryDesc: '支持单词直录，也支持短句自动拆词。',
	summaryBadge: '解析',
	placeholder: '粘贴或输入你的英文短句',
	composerTitle: '粘贴短句',
	composerBadge: '示例',
	composerButton: '智能拆词',
	progressPrefix: '拆出 ',
	progressSuffix: ' 个核心词',
	progressEditable: '可编辑',
	previewTitle: '拆词预览',
	previewAction: '全部加入',
	splitToast: '已生成拆词预览',
	addToast: '已加入词库',
	clearToast: '已清空录入内容',
	emptyInputToast: '请先输入单词或短句',
	defaultSentence: 'They had to abandon the plan.',
	stats: [
		{
			key: 'word',
			value: '单词',
			label: '手动录入',
			dotColor: '#6750a4'
		},
		{
			key: 'sentence',
			value: '短句',
			label: '自动拆词',
			dotColor: '#4d8be8'
		},
		{
			key: 'meaning',
			value: '释义',
			label: 'AI 建议',
			dotColor: '#3c8a5b'
		}
	],
	emptyPreviewWords: [
		{
			key: 'placeholder-a',
			word: '待拆词',
			meaning: '输入后自动生成',
			cardClass: 'vocab-entry__preview-card--gold',
			descClass: 'vocab-entry__preview-desc--gold'
		},
		{
			key: 'placeholder-b',
			word: '待补充',
			meaning: '支持手动编辑',
			cardClass: 'vocab-entry__preview-card--mint',
			descClass: 'vocab-entry__preview-desc--mint'
		}
	],
	defaultPreviewWords: [
		{
			key: 'abandon',
			word: 'abandon',
			meaning: 'v. 放弃',
			cardClass: 'vocab-entry__preview-card--gold',
			descClass: 'vocab-entry__preview-desc--gold'
		},
		{
			key: 'plan',
			word: 'plan',
			meaning: 'n. 计划',
			cardClass: 'vocab-entry__preview-card--mint',
			descClass: 'vocab-entry__preview-desc--mint'
		}
	],
	actionButtons: {
		clear: '清空',
		split: '拆词',
		add: '加入'
	}
}

export const WORD_TRANSLATE_ENTRY_TEXTS = {
	boardTitle: '单词APP / 中译英拆词页',
	headerLabel: '中译英录入',
	title: '中文转英文',
	levelText: 'AI',
	summaryTag: '中译英',
	summaryTitle: '自动翻译拆词',
	summaryDesc: '译文整句和重点单词都会一起入库。',
	summaryBadge: 'AI',
	placeholder: '输入中文句子，自动翻译并拆词',
	composerTitle: '中文原句',
	composerBadge: '译文',
	composerButton: '翻译拆词',
	storageHint: '整句入库',
	previewTitle: '拆词结果',
	previewAction: '全部加入',
	translateToast: '已生成译文与拆词结果',
	addToast: '已加入词库',
	clearToast: '已清空中译英内容',
	emptyInputToast: '请先输入中文句子',
	defaultSentence: '我决定放弃这个计划。',
	defaultTranslation: 'I decided to abandon this plan.',
	translationPlaceholder: '译文预览将显示在这里',
	stats: [
		{
			key: 'cn',
			value: '中文',
			label: '输入',
			dotColor: '#6750a4'
		},
		{
			key: 'en',
			value: '英文',
			label: '翻译',
			dotColor: '#4d8be8'
		},
		{
			key: 'sentence',
			value: '整句',
			label: '入库',
			dotColor: '#3c8a5b'
		}
	],
	emptyPreviewWords: [
		{
			key: 'translation',
			word: '翻译',
			meaning: '生成重点单词',
			cardClass: 'translate-entry__preview-card--gold',
			descClass: 'translate-entry__preview-desc--gold'
		},
		{
			key: 'sentence',
			word: '整句',
			meaning: '译文会同步入库',
			cardClass: 'translate-entry__preview-card--mint',
			descClass: 'translate-entry__preview-desc--mint'
		}
	],
	defaultPreviewWords: [
		{
			key: 'abandon',
			word: 'abandon',
			meaning: 'v. 放弃',
			cardClass: 'translate-entry__preview-card--gold',
			descClass: 'translate-entry__preview-desc--gold'
		},
		{
			key: 'plan',
			word: 'plan',
			meaning: 'n. 计划',
			cardClass: 'translate-entry__preview-card--mint',
			descClass: 'translate-entry__preview-desc--mint'
		}
	],
	actionButtons: {
		clear: '清空',
		translate: '翻译',
		add: '入库'
	}
}

export const WORD_TRAINING_TEXTS = {
	headerLabel: '今日第 12 组',
	title: '背单词训练',
	recallTitle: '先想一想词义',
	definitionButtonLabel: '显示释义',
	sentenceBadge: '例句',
	aidTitle: '记忆辅助',
	changeWordLabel: '换一词',
	progressLabel: '进度',
	statsLabels: {
		round: '轮次',
		difficulty: '难度',
		remaining: '剩余'
	},
	modalConfirmText: '知道了',
	answerToastPrefix: '已标记',
	answerOptions: [
		{
			key: 'unknown',
			label: '不认识',
			backgroundColor: '#fcf0d6',
			textColor: '#946a2e'
		},
		{
			key: 'blur',
			label: '模糊',
			backgroundColor: '#e8f4ee',
			textColor: '#378157'
		},
		{
			key: 'known',
			label: '认识',
			backgroundColor: '#d6c4ff',
			textColor: '#624db5'
		}
	],
	words: [
		{
			key: 'abandon',
			badgeLabel: '高频词',
			word: 'abandon',
			phonetic: '/əˈbændən/',
			partOfSpeech: 'v.',
			meaning: '放弃',
			detail: '常用于表示主动放弃计划、机会或希望，也可表示遗弃、离开某地。',
			currentProgress: 12,
			totalProgress: 20,
			masteryPercent: 64,
			round: '2/3',
			difficulty: 'B2',
			remaining: 8,
			sentence: 'They had to abandon the plan.',
			aidCards: [
				{
					key: 'root',
					title: '词根联想',
					desc: 'a- 离开',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'plan / hope',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		},
		{
			key: 'hesitate',
			badgeLabel: '核心词',
			word: 'hesitate',
			phonetic: '/ˈhezɪteɪt/',
			partOfSpeech: 'v.',
			meaning: '犹豫',
			detail: '表示一时拿不定主意，常接 before、about 或不定式结构。',
			currentProgress: 13,
			totalProgress: 20,
			masteryPercent: 72,
			round: '3/3',
			difficulty: 'B1',
			remaining: 7,
			sentence: "Don't hesitate to ask questions.",
			aidCards: [
				{
					key: 'root',
					title: '语感提示',
					desc: '停一下再决定',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'hesitate before',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		},
		{
			key: 'retain',
			badgeLabel: '真题词',
			word: 'retain',
			phonetic: '/rɪˈteɪn/',
			partOfSpeech: 'v.',
			meaning: '保留',
			detail: '常见于 retain talent、retain customers 等表达，强调继续拥有或保持。',
			currentProgress: 14,
			totalProgress: 20,
			masteryPercent: 58,
			round: '1/3',
			difficulty: 'B2',
			remaining: 6,
			sentence: 'The company wants to retain talent.',
			aidCards: [
				{
					key: 'root',
					title: '近义联想',
					desc: 'keep / hold',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'retain talent',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		}
	]
}

export const WORD_DEFINITION_TEXTS = {
	headerLabel: '已展开释义',
	title: '释义展示',
	usageTitle: '释义与用法',
	usageBadge: '已展开',
	usageActionLabel: '听发音',
	aidTitle: '记忆辅助',
	changeWordLabel: '换一词',
	statsLabels: {
		partOfSpeech: '词性',
		synonym: '近义',
		antonym: '反义'
	},
	answerToastPrefix: '已选择',
	pronounceToastPrefix: '播放发音',
	answerOptions: [
		{
			key: 'forgot',
			label: '忘了',
			backgroundColor: '#fcf0d6',
			textColor: '#946a2e'
		},
		{
			key: 'blur',
			label: '模糊',
			backgroundColor: '#e8f4ee',
			textColor: '#378157'
		},
		{
			key: 'remember',
			label: '记住',
			backgroundColor: '#d6c4ff',
			textColor: '#624db5'
		}
	],
	words: [
		{
			key: 'abandon',
			badgeLabel: '高频词',
			word: 'abandon',
			meaningLine: 'v. 放弃；中止',
			partOfSpeechValue: 'v.',
			synonymValue: 'quit',
			antonymValue: 'keep',
			currentProgress: 12,
			totalProgress: 20,
			masteryPercent: 64,
			usageText: 'abandon the plan = 放弃计划',
			usageLeftHint: '搭配 abandon hope',
			usageRightHint: '近义 quit',
			audioLabel: '/əˈbændən/',
			aidCards: [
				{
					key: 'root',
					title: '词根联想',
					desc: 'a- 离开',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'plan / hope',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		},
		{
			key: 'hesitate',
			badgeLabel: '核心词',
			word: 'hesitate',
			meaningLine: 'v. 犹豫；顾虑',
			partOfSpeechValue: 'v.',
			synonymValue: 'pause',
			antonymValue: 'act',
			currentProgress: 13,
			totalProgress: 20,
			masteryPercent: 72,
			usageText: 'hesitate before speaking = 说话前犹豫',
			usageLeftHint: '搭配 hesitate before',
			usageRightHint: '近义 pause',
			audioLabel: '/ˈhezɪteɪt/',
			aidCards: [
				{
					key: 'root',
					title: '语感提示',
					desc: '停一下再决定',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'ask / decide',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		},
		{
			key: 'retain',
			badgeLabel: '真题词',
			word: 'retain',
			meaningLine: 'v. 保留；保持',
			partOfSpeechValue: 'v.',
			synonymValue: 'keep',
			antonymValue: 'lose',
			currentProgress: 14,
			totalProgress: 20,
			masteryPercent: 58,
			usageText: 'retain talent = 留住人才',
			usageLeftHint: '搭配 retain talent',
			usageRightHint: '近义 keep',
			audioLabel: '/rɪˈteɪn/',
			aidCards: [
				{
					key: 'root',
					title: '近义联想',
					desc: 'keep / hold',
					backgroundColor: '#f7edd9',
					descColor: '#7a5a1e'
				},
				{
					key: 'collocation',
					title: '高频搭配',
					desc: 'retain memory',
					backgroundColor: '#e8f3ec',
					descColor: '#42664c'
				}
			]
		}
	]
}

export const WORD_FEEDBACK_TEXTS = {
	headerLabel: '第 12 组 · 已作答',
	title: '回答反馈',
	suggestionTitle: '反馈建议',
	suggestionLink: '错词本',
	repeatLabel: '再听',
	sentenceLabel: '例句',
	nextLabel: '下一词',
	sentenceModalTitle: '例句提示',
	sentenceModalConfirmText: '知道了',
	repeatToastPrefix: '播放发音',
	workbookToast: '错词本开发中',
	feedbackStates: {
		remember: {
			cardTag: '已答对',
			summaryPrefix: '你已记住：',
			masteryText: '正确',
			resultLabel: '正确',
			streakLabel: '4',
			nextReviewLabel: '2天',
			panelTitle: '回答正确',
			panelDesc: '记忆强度 +1，2 天后再次复习',
			panelBadge: 'Good',
			panelBadgeBg: '#e8f4ee',
			panelBadgeColor: '#378157',
			progressPercent: 60,
			scoreLabel: '+8分',
			masteryBg: 'rgba(242,250,245,0.96)',
			masteryColor: '#3d915f',
			progressIncrement: 1
		},
		blur: {
			cardTag: '已作答',
			summaryPrefix: '你标记为：',
			masteryText: '待巩固',
			resultLabel: '模糊',
			streakLabel: '2',
			nextReviewLabel: '今晚',
			panelTitle: '需要再巩固',
			panelDesc: '今晚再过 1 次，搭配例句加深印象',
			panelBadge: 'Again',
			panelBadgeBg: '#fcf0d6',
			panelBadgeColor: '#946a2e',
			progressPercent: 56,
			scoreLabel: '+3分',
			masteryBg: 'rgba(255,247,234,0.96)',
			masteryColor: '#a6712d',
			progressIncrement: 0
		},
		forgot: {
			cardTag: '已作答',
			summaryPrefix: '这次没想起：',
			masteryText: '重学',
			resultLabel: '忘了',
			streakLabel: '0',
			nextReviewLabel: '10分',
			panelTitle: '重新记一遍',
			panelDesc: '先听发音，再看例句，10 分钟后再次出现',
			panelBadge: 'Reset',
			panelBadgeBg: '#fde7e3',
			panelBadgeColor: '#b05a4f',
			progressPercent: 48,
			scoreLabel: '+1分',
			masteryBg: 'rgba(255,240,238,0.96)',
			masteryColor: '#b05a4f',
			progressIncrement: 0
		}
	},
	words: [
		{
			key: 'abandon',
			word: 'abandon',
			meaningText: '放弃，舍弃',
			currentProgress: 12,
			totalProgress: 20,
			confusionTitle: '易混词',
			confusionDesc: 'quit / reject',
			reviewTitle: '例句再看',
			reviewDesc: 'give up hope',
			sentenceText: 'abandon the plan = 放弃计划',
			audioLabel: '/əˈbændən/'
		},
		{
			key: 'hesitate',
			word: 'hesitate',
			meaningText: '犹豫，迟疑',
			currentProgress: 13,
			totalProgress: 20,
			confusionTitle: '易混词',
			confusionDesc: 'pause / delay',
			reviewTitle: '例句再看',
			reviewDesc: 'hesitate before answering',
			sentenceText: 'hesitate before speaking = 说话前犹豫',
			audioLabel: '/ˈhezɪteɪt/'
		},
		{
			key: 'retain',
			word: 'retain',
			meaningText: '保留，保持',
			currentProgress: 14,
			totalProgress: 20,
			confusionTitle: '易混词',
			confusionDesc: 'keep / reserve',
			reviewTitle: '例句再看',
			reviewDesc: 'retain talent',
			sentenceText: 'retain talent = 留住人才',
			audioLabel: '/rɪˈteɪn/'
		}
	]
}

export const WORD_GROUP_COMPLETE_TEXTS = {
	headerLabel: '今日任务已完成',
	title: '本组完成',
	completedTag: '已完成',
	completedValue: '20 / 20',
	completedDesc: '本组单词全部完成',
	masteryValue: '100%',
	panelTitle: '今晚表现不错',
	panelDesc: '累计完成 20 词，明晚 21:00 再提醒',
	panelBadge: '完成',
	panelProgressLeft: '正确率 85%',
	panelProgressRight: '20词',
	panelButtonLabel: '再来一组',
	sectionTitle: '接下来',
	sectionLink: '回首页',
	reportToast: '学习报告开发中',
	wrongBookToast: '错词本开发中',
	answerActions: {
		wrongBook: '错词本',
		restart: '再来',
		home: '回首页'
	},
	stats: [
		{
			key: 'mastered',
			value: '14',
			label: '掌握',
			dotColor: '#6750a4'
		},
		{
			key: 'review',
			value: '4',
			label: '待复习',
			dotColor: '#4d8be8'
		},
		{
			key: 'wrong',
			value: '2',
			label: '错词',
			dotColor: '#3c8a5b'
		}
	],
	nextCards: [
		{
			key: 'wrong-book',
			title: '查看错词',
			desc: '2 个待回顾',
			cardClass: 'word-complete__next-card--gold'
		},
		{
			key: 'report',
			title: '学习报告',
			desc: '用时 6 分钟',
			cardClass: 'word-complete__next-card--mint'
		}
	]
}
