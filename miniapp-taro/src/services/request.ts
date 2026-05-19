import Taro from '@tarojs/taro'
import type { ApiEnvelope } from '@/types/content'

const DEFAULT_API_BASE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://api.novaluxaistudio.cn/api'
    : 'http://192.168.60.41:3001/api'
const rawApiBaseUrl = (process.env.TARO_APP_API_BASE_URL || '').trim()
const configuredApiBaseUrl =
  rawApiBaseUrl && !rawApiBaseUrl.includes('example.com') ? rawApiBaseUrl : DEFAULT_API_BASE_URL
const API_BASE_URL_CANDIDATES = Array.from(
  new Set([
    configuredApiBaseUrl.replace(/\/$/, ''),
    DEFAULT_API_BASE_URL.replace(/\/$/, ''),
    ...(process.env.NODE_ENV === 'production'
      ? []
      : ['http://192.168.60.41:3001/api', 'http://localhost:3001/api', 'http://127.0.0.1:3001/api']),
  ]),
)

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST'
  data?: unknown
}

export async function request<TData>({ url, method = 'GET', data }: RequestOptions) {
  let lastError: unknown = null

  for (const baseUrl of API_BASE_URL_CANDIDATES) {
    try {
      const response = await Taro.request<ApiEnvelope<TData>>({
        url: `${baseUrl}${url}`,
        method,
        data,
        timeout: 10000,
        header: {
          'content-type': 'application/json',
        },
      })

      if (response.statusCode >= 200 && response.statusCode < 300) {
        if (response.data.success) {
          return response.data.data
        }

        throw new Error(response.data.error)
      }

      throw new Error(`请求失败: ${response.statusCode}`)
    } catch (error) {
      lastError = error
    }
  }

  const message = lastError instanceof Error ? lastError.message : '网络异常，请稍后重试'
  Taro.showToast({
    title: message,
    icon: 'none',
    duration: 2000,
  })
  throw lastError
}
