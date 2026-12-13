import matplotlib.pyplot as plt
import matplotlib.dates as mdates
from datetime import datetime
import numpy as np

with open('history/season3/counter_log.txt', 'r') as file:
    dates = np.array([
        datetime.strptime(line.strip(), '%Y-%m-%d %H:%M:%S')
        for line in file
    ])

dates.sort()
counts = np.arange(1, len(dates) + 1)

fig = plt.figure(figsize=(12.5, 5.7))
fig.canvas.manager.set_window_title("Counter")

plt.plot(dates, counts, color="tab:purple", linewidth=3)

plt.gca().xaxis.set_major_formatter(mdates.DateFormatter('%d.%m.%Y'))
plt.gca().xaxis.set_major_locator(mdates.AutoDateLocator())

plt.yticks(np.linspace(1, counts.max(), 10, dtype=int))
plt.ylim(bottom=0, top=counts.max() * 1.05)

plt.margins(x=0, y=0)
plt.title('Counter')

plt.tight_layout()
plt.show()
