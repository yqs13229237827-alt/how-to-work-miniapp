import { useCallback, useMemo, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getTestQuestion, submitTest } from '@/services/content'
import type { TestQuestion } from '@/types/content'
import './index.scss'

export default function TestRunnerPage() {
  const [testId, setTestId] = useState('fish-index')
  const [question, setQuestion] = useState<TestQuestion | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadQuestion = useCallback(async (nextTestId: string) => {
    try {
      setLoading(true)
      setError('')
      setQuestion(await getTestQuestion(nextTestId))
    } catch (err) {
      setError(err instanceof Error ? err.message : '题目加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useLoad((options) => {
    const nextTestId = options?.testId || 'fish-index'
    setTestId(nextTestId)
    void loadQuestion(nextTestId)
  })

  const progressWidth = useMemo(() => `${(question?.progress ?? 0) * 100}%`, [question])

  const handleSubmit = async () => {
    if (!question || !selected || submitting) {
      return
    }

    try {
      setSubmitting(true)
      const response = await submitTest(testId, { [question.id]: selected })
      void Taro.navigateTo({ url: `/pages/result/index?resultId=${response.resultId}&kind=${response.resultKind}` })
    } catch (err) {
      setError(err instanceof Error ? err.message : '提交失败')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageShell title='测试答题' subtitle='保留轻量趣味测试，但结果会继续承接到知识内容和详细分析'>
      <LoadState loading={loading} error={error} onRetry={() => loadQuestion(testId)} />

      {question ? (
        <>
          <View className='runner-progress'>
            <View className='runner-progress__track'>
              <View className='runner-progress__bar' style={{ width: progressWidth }} />
            </View>
            <Text className='runner-progress__meta'>
              {question.step} / {question.totalSteps}
            </Text>
          </View>

          <View className='runner-question'>
            <Text className='runner-question__caption'>{question.caption}</Text>
            <Text className='runner-question__title'>{question.title}</Text>
          </View>

          <View className='runner-options'>
            {question.options.map((option) => (
              <Button
                key={option.id}
                className={`runner-option ${selected === option.id ? 'runner-option--active' : ''}`}
                onClick={() => setSelected(option.id)}
              >
                <View className='runner-option__prefix'>{option.label}</View>
                <View className='runner-option__body'>
                  <Text className='runner-option__text'>{option.text}</Text>
                </View>
                <View className='runner-option__emoji'>{option.emoji}</View>
              </Button>
            ))}
          </View>

          <View className='runner-actions'>
            <Button className='runner-actions__ghost' onClick={() => Taro.navigateBack()}>
              返回列表
            </Button>
            <Button className='runner-actions__primary' onClick={handleSubmit} loading={submitting} disabled={!selected}>
              {submitting ? '提交中' : '提交测试'}
            </Button>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
