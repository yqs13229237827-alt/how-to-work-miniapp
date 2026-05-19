import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getTests } from '@/services/content'
import type { TestItem } from '@/types/content'
import './index.scss'

const testMeta: Record<string, { badge: string; scenario: string; nextStep: string }> = {
  'fish-index': {
    badge: '先做这题',
    scenario: '适合第一次进入小程序，先用一套轻量问题确认自己的劳动权益常识基础。',
    nextStep: '测完先去看合同、工资、辞退这 3 类高频内容，更容易补齐薄弱点。',
  },
  'worker-level': {
    badge: '看敏感度',
    scenario: '适合想知道自己是否能及时识别“主动离职”“协商解除”“以后补签”这类风险话术。',
    nextStep: '做完优先去看被辞退、被逼离职和未签合同相关内容。',
  },
  'risk-check': {
    badge: '排查风险',
    scenario: '适合已经遇到现实问题，想快速看看自己最容易在哪一类劳动权益风险上吃亏。',
    nextStep: '测完直接去“遇事怎么办”页按场景看第一步动作和证据清单。',
  },
  'salary-sim': {
    badge: '入职避坑',
    scenario: '适合准备入职、试用期在职或想复盘自己 offer、合同是否看仔细的人。',
    nextStep: '做完去看入职避坑核对单和未签合同专题，更适合马上行动。',
  },
  'happiness-index': {
    badge: '轻量热门',
    scenario: '适合想先用一个轻松入口感受自己当前打工体验的人，传播性也更强。',
    nextStep: '做完建议回到知识页，看哪些因素在真实工作中最容易影响幸福感和边界感。',
  },
  'burnout-check': {
    badge: '最近可测',
    scenario: '适合最近明显觉得累、烦、拖、抗拒工作消息时快速识别自己的倦怠信号。',
    nextStep: '做完建议优先去看“遇事怎么办”与边界类内容，把高消耗场景先拆出来处理。',
  },
}

export default function TestsPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tests, setTests] = useState<TestItem[]>([])

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const payload = await getTests()
      setTests(payload)
    } catch (err) {
      setError(err instanceof Error ? err.message : '测试列表加载失败')
    } finally {
      setLoading(false)
      Taro.stopPullDownRefresh()
    }
  }, [])

  useDidShow(() => {
    void loadData()
  })

  usePullDownRefresh(() => {
    void loadData()
  })

  return (
    <PageShell title='趣味测试' subtitle='保留轻量测试，但现在测试服务于权益认知、风险识别和入职避坑'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      <View className='badge-row'>
        <Text className='badge badge--primary'>热门测试</Text>
        <Text className='badge'>权益认知</Text>
        <Text className='badge'>先测后学</Text>
      </View>

      <View className='section-card'>
        <View className='section-card__header'>
          <Text className='section-card__title'>怎么用更合理</Text>
          <Text className='section-card__extra'>建议 5 分钟内完成</Text>
        </View>
        <View className='usage-list'>
          <View className='usage-item'>
            <Text className='usage-item__title'>1. 先做基础常识测试</Text>
            <Text className='usage-item__desc'>先确认你对劳动合同、拖欠工资、加班、辞退这些基础问题有没有明显盲区。</Text>
          </View>
          <View className='usage-item'>
            <Text className='usage-item__title'>2. 再补风险识别</Text>
            <Text className='usage-item__desc'>如果你已经遇到现实问题，再做风险识别测试，会更容易知道自己最该补哪一块知识。</Text>
          </View>
          <View className='usage-item'>
            <Text className='usage-item__title'>3. 最后回到知识页落地</Text>
            <Text className='usage-item__desc'>测试只负责帮你识别薄弱点，真正的解法还是要回到权益知识和“遇事怎么办”页面里看。</Text>
          </View>
        </View>
      </View>

      <View className='section-card'>
        <View className='section-card__header'>
          <Text className='section-card__title'>推荐测试顺序</Text>
          <Text className='section-card__extra'>按目标选择</Text>
        </View>
        <View className='route-list'>
          <View className='route-card route-card--purple'>
            <Text className='route-card__tag'>路线 01</Text>
            <Text className='route-card__title'>第一次来先测什么</Text>
            <Text className='route-card__desc'>权益常识测试 → 职场风险敏感度 → 回到权益知识页看高频专题。</Text>
          </View>
          <View className='route-card route-card--orange'>
            <Text className='route-card__tag'>路线 02</Text>
            <Text className='route-card__title'>已经遇到问题了</Text>
            <Text className='route-card__desc'>风险测试 → 遇事怎么办 → 去看对应文章和证据清单。</Text>
          </View>
          <View className='route-card route-card--green'>
            <Text className='route-card__tag'>路线 03</Text>
            <Text className='route-card__title'>准备入职或换工作</Text>
            <Text className='route-card__desc'>入职避坑测试 → 入职核对单 → 合同与试用期专题。</Text>
          </View>
        </View>
      </View>

      <View className='section-card'>
        <View className='section-card__header'>
          <Text className='section-card__title'>热门测试专题</Text>
          <Text className='section-card__extra'>更轻、更好传播</Text>
        </View>
        <View className='route-list'>
          <View className='route-card route-card--purple'>
            <Text className='route-card__tag'>专题 01</Text>
            <Text className='route-card__title'>幸福感与状态</Text>
            <Text className='route-card__desc'>适合先做“打工幸福指数”和“职场倦怠信号”，看看你现在是累、烦，还是还有稳定感。</Text>
          </View>
          <View className='route-card route-card--orange'>
            <Text className='route-card__tag'>专题 02</Text>
            <Text className='route-card__title'>权益认知与风险</Text>
            <Text className='route-card__desc'>适合先做劳动权益常识、风险敏感度、踩坑识别三类，更实用也更贴当前主轴。</Text>
          </View>
        </View>
      </View>

      {tests.map((item) => (
        <View key={item.id} className='test-card'>
          <View className='test-card__emoji'>{item.emoji}</View>
          <View className='test-card__body'>
            <View className='test-card__header'>
              <Text className='test-card__title'>{item.title}</Text>
              {testMeta[item.id] ? <Text className='test-card__badge'>{testMeta[item.id].badge}</Text> : null}
            </View>
            <Text className='test-card__desc'>{item.subtitle}</Text>
            {testMeta[item.id] ? (
              <View className='test-card__tips'>
                <View className='test-tip'>
                  <Text className='test-tip__label'>适合什么时候做</Text>
                  <Text className='test-tip__text'>{testMeta[item.id].scenario}</Text>
                </View>
                <View className='test-tip'>
                  <Text className='test-tip__label'>做完下一步</Text>
                  <Text className='test-tip__text'>{testMeta[item.id].nextStep}</Text>
                </View>
              </View>
            ) : null}
            <Text className='test-card__meta'>
              已有 {item.participants.toLocaleString()} 人参与
            </Text>
            <Button
              className='test-card__button'
              onClick={() => {
                void Taro.navigateTo({ url: `/pages/test-runner/index?testId=${item.id}` })
              }}
            >
              立即测试
            </Button>
          </View>
        </View>
      ))}
    </PageShell>
  )
}
