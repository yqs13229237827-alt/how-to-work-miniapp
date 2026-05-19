import { Button, Text, View } from '@tarojs/components'
import './index.scss'

interface LoadStateProps {
  loading: boolean
  error: string
  onRetry?: () => void
}

export default function LoadState({ loading, error, onRetry }: LoadStateProps) {
  if (loading) {
    return (
      <View className='load-state'>
        <Text className='load-state__title'>加载中...</Text>
        <Text className='load-state__desc'>正在拉取最新内容</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className='load-state'>
        <Text className='load-state__title'>内容加载失败</Text>
        <Text className='load-state__desc'>{error}</Text>
        {onRetry ? (
          <Button className='load-state__button' onClick={onRetry}>
            重新加载
          </Button>
        ) : null}
      </View>
    )
  }

  return null
}
