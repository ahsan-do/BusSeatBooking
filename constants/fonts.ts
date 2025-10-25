export const Fonts = {
    InterBlack : 'Inter_18pt-Black',
    InterBold : 'Inter_18pt-Bold',
    InterLight : 'Inter_18pt-Light',
    InterMedium : 'Inter_18pt-Medium',
    InterRegular : 'Inter_18pt-Regular',
    InterSemiBold : 'Inter_18pt-SemiBold',
    InterThin : 'Inter_18pt-Thin'
} as const

export type FontName = keyof typeof Fonts

