import dayjs, { Dayjs } from "dayjs";
import { useEffect, useState } from "react";

export function useDate(initial: Date | undefined | null) {
  const [date, setDate] = useState<Dayjs>(dayjs(initial))

  useEffect(() => {
    setDate(dayjs(initial))
  }, [initial])

  return {
    get: date,
    set: setDate,
    formattedDateTimeString: date?.format("DD-MM-YY HH:mm") || "",
    formattedDateString: date?.format("DD-MM-YY") || "",
    handleChange: (newDate: Dayjs | null) => newDate && setDate(newDate),
    date: date?.toDate(),
  };
}
