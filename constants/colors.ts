export const Colors = {
   primary: '#D30A00',
   BGT : '#FEEEF0',
   BGB: '#F8F8F8',
   disabled: '#FF6260',
    dark :'#0E0E0E',
    orange : '#F5A522',
    title: '#001E39',
    subTitle: '#CD8885',
    placeholderText:'#BFBFBF'
} as const

export type ColorName = keyof typeof Colors