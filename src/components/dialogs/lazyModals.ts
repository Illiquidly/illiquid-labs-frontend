import { FieldValues } from 'react-hook-form'

import { lazyModal } from './lazyModal'

export const ConfirmModal = lazyModal<string>()(() => import('./ConfirmModal'))
export const FormModal = lazyModal<FieldValues>()(() => import('./FormModal'))
export const MessageModal = lazyModal()(() => import('./MessageModal'))
