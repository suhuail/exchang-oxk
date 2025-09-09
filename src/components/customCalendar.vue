<template>
    <div class="calendar">
      <div class="calendar-header">
        <!-- Month/Year navigation -->
        <button @click="prevMonth">‹</button>
        <span>{{ year }}{{ $t('message.asset.year') }} {{ month + 1 }}{{ $t('message.asset.month') }}</span>
        <button @click="nextMonth">›</button>
      </div>
      <div class="calendar-grid">
        <div class="calendar-weekdays">
          <div v-for="(day, i) in weekDays" :key="i" class="calendar-weekday">{{ day }}</div>
        </div>
        <div class="calendar-days">
            <div
                v-for="(date, i) in days"
                :key="i"
                class="calendar-day"
            >
                <span
                v-if="date"
                :class="isToday(date) ? 'today-circle' : ''"
                >
                {{ date.getDate() }}
                </span>
            </div>
        </div>
      </div>
    </div>
  </template>
  <script>
  export default {
    name: "CustomCalendar",
    data() {
      const today = new Date();
      return {
        year: today.getFullYear(),
        month: today.getMonth(), // 0-indexed
        weekDays: [
          this.$t('message.asset.week.sunday'),
          this.$t('message.asset.week.monday'),
          this.$t('message.asset.week.tuesday'),
          this.$t('message.asset.week.wednesday'),
          this.$t('message.asset.week.thursday'),
          this.$t('message.asset.week.friday'),
          this.$t('message.asset.week.saturday')
        ],
      };
    },
    computed: {
      days() {
        // Get first day of month
        const firstDay = new Date(this.year, this.month, 1);
        // Get last day of month
        const lastDay = new Date(this.year, this.month + 1, 0);
        // Calculate leading empty cells
        const leading = firstDay.getDay();
        // Total days in month
        const totalDays = lastDay.getDate();
        // Build array for grid (6 rows x 7 days = 42 cells)
        const days = [];
        for (let i = 0; i < leading; i++) days.push(null);
        for (let d = 1; d <= totalDays; d++) days.push(new Date(this.year, this.month, d));
        while (days.length < 42) days.push(null);
        return days;
      }
    },
    methods: {
      prevMonth() {
        if (this.month === 0) {
          this.year--;
          this.month = 11;
        } else {
          this.month--;
        }
      },
      nextMonth() {
        if (this.month === 11) {
          this.year++;
          this.month = 0;
        } else {
          this.month++;
        }
      },
      isToday(date) {
        if (!date) return false;
        const today = new Date();
        return (
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate()
        );
        }
    }
  };
  </script>
  <style scoped>
  .calendar { width: 100%;}
  .calendar-header { display: flex; justify-content: center; align-items: center; gap: 1rem; margin-bottom: 1rem; }
  .calendar-grid { background: #fafafa; border-radius: 12px; padding: 1rem; }
  .calendar-weekdays, .calendar-days { display: grid; grid-template-columns: repeat(7, 1fr); }
  .calendar-weekday { text-align: center; font-weight: bold; padding: 0.5rem 0; }
  .calendar-day { min-height: 80px; border: 1px solid #f0f0f0; text-align: right; padding: 0.5rem; background: #fff; }
  .today-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #000;
  color: #fff;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-weight: bold;
  font-size: 1rem;
  float: right; /* To match your screenshot's position */
  margin: 4px 4px 0 0;
}
  </style>