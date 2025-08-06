import dayjs from "dayjs";

export function durationNow(date) {
  let now = dayjs()
  let dateDay = dayjs(date)
  let duration = now.diff(dateDay, 'minute')
  if (duration <= 120) {
    return duration + '分钟'
  }
  duration = now.diff(dateDay, 'hour')
  if (duration <= 72) {
    return duration + '小时'
  }
  duration = now.diff(dateDay, 'day')
  return duration + '天'
}
