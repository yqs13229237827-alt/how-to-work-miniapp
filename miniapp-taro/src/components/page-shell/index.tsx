import { PropsWithChildren } from 'react'
import { Text, View } from '@tarojs/components'
import './index.scss'

interface PageShellProps extends PropsWithChildren {
  title: string
  subtitle?: string
}

export default function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <View className='page-shell'>
      <View className='page-shell__header'>
        <Text className='page-shell__title'>{title}</Text>
        {subtitle ? <Text className='page-shell__subtitle'>{subtitle}</Text> : null}
      </View>
      <View className='page-shell__body'>{children}</View>
    </View>
  )
}
