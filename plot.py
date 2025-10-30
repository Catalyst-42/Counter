import matplotlib.pyplot as plt
import matplotlib.dates as mdates
from datetime import datetime
import numpy as np

with open('logs/counter_log_7687038.txt', 'r') as file:
    lines = file.readlines()

dates = []
for line in lines:
    date = datetime.strptime(line.strip(), '%Y-%m-%d %H:%M:%S')
    dates.append(date)

dates.sort()
counts = list(range(1, len(dates) + 1))

# Create plot
fig = plt.figure(figsize=(12.5, 5.7))
fig.canvas.manager.set_window_title("Counter")

plt.plot(
    dates, 
    counts, 
    color="tab:purple",
    linewidth=3
)

plt.gca().xaxis.set_major_formatter(mdates.DateFormatter('%d.%m.%Y'))
plt.gca().xaxis.set_major_locator(mdates.AutoDateLocator())

plt.yticks(np.linspace(1, len(dates), 10, dtype=int))
plt.yscale("log")

plt.margins(x=0, y=0)
plt.title('Логарифмический результат накручивания счётчика')

plt.tight_layout()
plt.show()
