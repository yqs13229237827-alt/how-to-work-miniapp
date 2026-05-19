import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getKnowledgeArticles, getProfile, getToolTemplates } from '@/services/content'
import type { KnowledgeArticle, ProfileSummary, ToolTemplate } from '@/types/content'
import './index.scss'

type ProfilePayload = {
  profile: ProfileSummary
  articles: KnowledgeArticle[]
  tools: ToolTemplate[]
}

const profileMenus = [
  { key: 'favorites', title: '我的收藏', subtitle: '集中查看你收藏过的知识文章、专题和清单' },
  { key: 'history', title: '最近阅读', subtitle: '回看你最近关注过的问题和处理方向' },
  { key: 'tools', title: '常用清单', subtitle: '把证据清单、入职核对单和应对卡片放在一起' },
  { key: 'tests', title: '测试结果', subtitle: '保留你的权益常识与风险识别结果，方便继续补知识' },
  { key: 'help', title: '帮助与说明', subtitle: '查看内容使用说明、适用范围和常见问题' },
]

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<ProfilePayload | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const [profile, articles, tools] = await Promise.all([getProfile(), getKnowledgeArticles(), getToolTemplates()])
      setPayload({ profile, articles, tools })
    } catch (err) {
      setError(err instanceof Error ? err.message : '个人中心加载失败')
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

  const handleMenuClick = (key: string) => {
    if (key === 'tools') {
      void Taro.switchTab({ url: '/pages/guide/index' })
      return
    }

    if (key === 'tests') {
      void Taro.switchTab({ url: '/pages/tests/index' })
      return
    }

    void Taro.showToast({ title: '该功能已预留', icon: 'none' })
  }

  return (
    <PageShell title='我的' subtitle='沉淀收藏、最近阅读和常用权益清单，方便遇事时快速回看'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          <View className='profile-hero'>
            <View>
              <Text className='profile-hero__caption'>我的权益工具箱</Text>
              <Text className='profile-hero__name'>{payload.profile.name}</Text>
              <Text className='profile-hero__id'>{payload.profile.memberId}</Text>
            </View>
            <View className='profile-hero__avatar'>📚</View>
          </View>

          <View className='profile-pill-row'>
            <Text className='profile-pill'>收藏 {payload.profile.favorites}</Text>
            <Text className='profile-pill'>阅读记录 {payload.profile.reports}</Text>
            <Text className='profile-pill'>提醒 {payload.profile.notifications}</Text>
          </View>

          <View className='stat-grid'>
            <View className='stat-card'>
              <Text className='stat-card__value'>{payload.profile.favorites}</Text>
              <Text className='stat-card__label'>我的收藏</Text>
            </View>
            <View className='stat-card'>
              <Text className='stat-card__value'>{payload.profile.reports}</Text>
              <Text className='stat-card__label'>最近阅读</Text>
            </View>
            <View className='stat-card'>
              <Text className='stat-card__value'>{payload.articles.length}</Text>
              <Text className='stat-card__label'>知识主题</Text>
            </View>
            <View className='stat-card'>
              <Text className='stat-card__value'>{payload.tools.length}</Text>
              <Text className='stat-card__label'>常用清单</Text>
            </View>
          </View>

          <View className='profile-week-card'>
            <Text className='profile-week-card__label'>使用建议</Text>
            <Text className='profile-week-card__value'>先把常见问题收藏起来</Text>
            <Text className='profile-week-card__desc'>
              这个页面不再强调打卡和勋章，而是帮助你沉淀对自己真正有用的内容。建议优先收藏“未签合同、拖欠工资、被辞退、加班争议”这几类高频问题。
            </Text>
          </View>

          <View className='menu-list'>
            <View className='menu-item'>
              <Text className='menu-item__title'>建议优先收藏</Text>
              <Text className='menu-item__desc'>
                {payload.articles
                  .slice(0, 2)
                  .map((item) => item.title)
                  .join(' / ')}
              </Text>
            </View>
            <View className='menu-item'>
              <Text className='menu-item__title'>常用清单入口</Text>
              <Text className='menu-item__desc'>
                {payload.tools
                  .slice(0, 2)
                  .map((item) => item.title)
                  .join(' / ')}
              </Text>
            </View>
          </View>

          <View className='menu-list'>
            {profileMenus.map((item) => (
              <Button key={item.key} className='menu-item' onClick={() => handleMenuClick(item.key)}>
                <Text className='menu-item__title'>{item.title}</Text>
                <Text className='menu-item__desc'>{item.subtitle}</Text>
              </Button>
            ))}
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
