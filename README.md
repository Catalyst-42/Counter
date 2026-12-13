# Counter
Simple counter of page loadings. Count only access on that page and logs it by date and total value. Also has a seveeral hardcoded additional hidden labels displayed with use of some math.

![Counter](<img/Counter - Values.png>)

## Usage
Project depends only on PHP. Simply run a server and test it on: 

```zsh
php -S localhost:8080
```

You can also define a cron job to collect historical values of a log by timer via `counter_log.sh` script. And later on check the jumps of a values via python script `plot.py`. But to run it you need to install known depencencies:

```zsh
pip install -r requirements.txt
python3 plot.py
```

Script will output a simple linear plot of a history of counter value. 

![Plot](<img/Counter - Plot.png>)
