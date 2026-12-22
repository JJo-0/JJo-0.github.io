yowasp-yosys -s fifo.ys > synthesis.log
grep -A 24 '^=== sensor_fifo ===' synthesis.log
