'use client'
import React from 'react';
import Image from 'next/image';
import { colors } from '@/theme';
import { validateImageUrl } from '@/utils/validation';

export interface AvatarProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

export function Avatar(props: AvatarProps) {
  return (
    <div>
      <Image
        alt={''}
        src={validateImageUrl(props.src) ? `${props.src}` : 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALEAAACUCAMAAADrljhyAAAAQlBMVEXZ3OFveH/c3+RsdXxocXjf4ud7g4p/h43Bxcq5vsOKkZfT19zN0dZ1fYTGys94gYeTmqCzuL6coqissbemrLFjbHRzL06wAAAEXElEQVR4nO2c0ZKrIAxAJYCgqAVt//9XL9R273ZrW0AwdIazLzuzL2eZGAImNk2lUqlUKpVKpVKpfDlwB1vEDw5qkp0xppOTAo6t8wlraOZejIQySkbRz8b+B9hSbwAY5hO1kBX362keCo6OQTNG/sKYHrDFtgF1Hp99r87jWRW4zHwQP9HwF0rFUNwjCOal7+psSlvl81thp3zGVnyAzx+EnfJcUGDw8/Yj9wg7F6MMy6cFvi3zUkgsgxw9jUdZhrJq/YStcquwZR1c+wTxCtMFhDJ0/sJWuUOPC1DCNyaucSHQ92vfPPGjjJ4vBu/H7mbcIhdyYEKi2MGQCwwIiuLrIgtUY5gugcKEXCZMZT6HBoUNC9yKqA0WJqRF9IUpQpgQxLDggcl4hS6IYTFHGc94wk0fZdyj+YKKNEarLWAI3j+uxmJAM55OUcYntGRRjavxlnFgcXwzbvGMvy9XfJ1xE72DYAl/3y7dNDrKWOMJwznK+IxXH0MXIUwI4r0QDFHGeKki5vCPffznEYcQ3LcLICNO/8jX3sHChKD62vwWfO+GmNuuxuE3FqiXWBYV8E7husQa+1VI8CZSwGuFoNqCanTh0H0Pc7+7w43/HfLFFPB2zK6y9yUymwtYYYfyDGWKnifugF+Ks4mtkCV29J+VGeZh6RluXnQ1/fiOZTx0/4FJs9fRTJnG3pyfgabrN7rdruvL+q4pTrhZOwrbax/h755CStqCuwqBw+TaNttxJPZnbF3j5gRFd2466UZNk5SdlNOkmsJ1bwB8WQNypVKpeMAfwdZ5h8u+ahi6Zda9cPR6XrphUOufSsM6WVctyOXCGKMr9rfLhQhtvQuTBt5MzpZtFpxW3FlP5UyGAFeLcIXam4Le/VEsqghnULLfXtuNte4l+lEPlOm9dO/SvUF1BjCvh0BehYcwaA8hgAz1vTlLHGcY3p1F3zozjXL9ZkT4O5A7TJijdXmjSdwC35aZ6ObQDRwkjV/g2zLTQ985LTt112VejtKFRkekiA1lqo+5dwGfa0E/WH+EMgw7csST8gENOJG9Qa/I3zMETVSL2xvlU97ACJyw8VLOO4UT13z1QTlra1ZUT/dH5Xw933xJlyV+w3I11oMMH1fx45Jnw06c136TK8dFteN5Kudo2gufEgshw0QZqCTVzysoTZ6VQ+ZfY0g+M8tlVl+HTKocOasSQuK5FjC5ha1y0ocvfQG0YSwS1hc8aIo7Ftali2Tw/BTBPuiYLCzyFRSPpCsvePZEsUL7RGEROU0aQ6K2EchSx29BE3WX5d89fozTHKAg/wb9nzTPXnBTdDwszUeHDguKVANEw3HCVjnB1y141rPHX1iCPj6e8Xj3DE1Q2POYzyfE0+42tue7Q433n/dipmr2sH8iJ9fN1Uvj3TdaMbNWe0gwp3VoqkhyO3TACe/BWOwVPuJM+mi8s3yD0K9I7TZud15zwnQ6VJiQvZ8xADkebLz3y4DVOIHxP/hCODQnrMT5AAAAAElFTkSuQmCC'}
        width={props.size === 'small' ? 40 : props.size === 'normal' ? 60 : props.size === 'huge' ? 150 : 80}
        height={props.size === 'small' ? 40 : props.size === 'normal' ? 60 : props.size === 'huge' ? 150 : 80}
        style={{ objectFit: 'cover', backgroundRepeat: 'no-repeat', borderRadius: props.rounded ? '100%' : 0, borderWidth: 3, borderColor: colors.teal }}
        placeholder="blur"
        blurDataURL={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkXzmxHgADwgHCYen2vgAAAABJRU5ErkJggg=="}
      />
    </div>
  );
}

