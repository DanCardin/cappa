window.BENCHMARK_DATA = {
  "lastUpdate": 1797038972724,
  "repoUrl": "https://github.com/DanCardin/cappa",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "ddcardin@gmail.com",
            "name": "Dan Cardin",
            "username": "DanCardin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0aa00e0d97ee753755a2dbbfa1d1f493d6a8a7aa",
          "message": "Merge pull request #297 from DanCardin/dc/bench-suite\n\nperf: Add cross library benchmarks of a real example.",
          "timestamp": "2026-12-11T20:27:41-05:00",
          "tree_id": "0fb72313d0602fedccc2cbcaf98cffd7694b0c1a",
          "url": "https://github.com/DanCardin/cappa/commit/0aa00e0d97ee753755a2dbbfa1d1f493d6a8a7aa"
        },
        "date": 1797038971633,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 960.4652872627051,
            "unit": "iter/sec",
            "range": "stddev: 0.00007774735515021242",
            "extra": "mean: 1.041162042253466 msec\nrounds: 284"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 849.7817716068711,
            "unit": "iter/sec",
            "range": "stddev: 0.00010013232840378154",
            "extra": "mean: 1.1767727120212028 msec\nrounds: 757"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 642.6727939514393,
            "unit": "iter/sec",
            "range": "stddev: 0.0001230648374000566",
            "extra": "mean: 1.556001762345584 msec\nrounds: 324"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 85.75704452673004,
            "unit": "iter/sec",
            "range": "stddev: 0.0011140545838448145",
            "extra": "mean: 11.66084961904564 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 616.277817288242,
            "unit": "iter/sec",
            "range": "stddev: 0.00006361550728802679",
            "extra": "mean: 1.6226448071751474 msec\nrounds: 223"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 456.44162993519785,
            "unit": "iter/sec",
            "range": "stddev: 0.00037619818083008046",
            "extra": "mean: 2.190860636752113 msec\nrounds: 468"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 602.3466393549548,
            "unit": "iter/sec",
            "range": "stddev: 0.0002022611501056714",
            "extra": "mean: 1.6601736187503047 msec\nrounds: 160"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 81.30309228035976,
            "unit": "iter/sec",
            "range": "stddev: 0.002139571115546494",
            "extra": "mean: 12.299655178571456 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 786.1029558714882,
            "unit": "iter/sec",
            "range": "stddev: 0.000047177348910877335",
            "extra": "mean: 1.272098002597359 msec\nrounds: 385"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 891.8987033665651,
            "unit": "iter/sec",
            "range": "stddev: 0.000551676816916657",
            "extra": "mean: 1.1212035584594924 msec\nrounds: 727"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 866.0800319051621,
            "unit": "iter/sec",
            "range": "stddev: 0.00003133396882712553",
            "extra": "mean: 1.154627705479189 msec\nrounds: 438"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 997.8061267981916,
            "unit": "iter/sec",
            "range": "stddev: 0.000060647422033293936",
            "extra": "mean: 1.0021986968639371 msec\nrounds: 861"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 580.5930713086246,
            "unit": "iter/sec",
            "range": "stddev: 0.00006512919505125738",
            "extra": "mean: 1.7223767375419334 msec\nrounds: 301"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 667.8052655064209,
            "unit": "iter/sec",
            "range": "stddev: 0.00010824680963497848",
            "extra": "mean: 1.4974425205252968 msec\nrounds: 609"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1653.5510078756488,
            "unit": "iter/sec",
            "range": "stddev: 0.000029041981676897935",
            "extra": "mean: 604.7590883118392 usec\nrounds: 770"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1421.3394913316154,
            "unit": "iter/sec",
            "range": "stddev: 0.00002252128100017518",
            "extra": "mean: 703.5616797385447 usec\nrounds: 1071"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2020.796083703937,
            "unit": "iter/sec",
            "range": "stddev: 0.0000488935879318154",
            "extra": "mean: 494.8544823815623 usec\nrounds: 1646"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1032.621513148338,
            "unit": "iter/sec",
            "range": "stddev: 0.0000457826736577466",
            "extra": "mean: 968.4090320287063 usec\nrounds: 281"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 837.6043157615568,
            "unit": "iter/sec",
            "range": "stddev: 0.00003451589577768106",
            "extra": "mean: 1.1938811455272786 msec\nrounds: 749"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 632.8266294541871,
            "unit": "iter/sec",
            "range": "stddev: 0.00010536922482475934",
            "extra": "mean: 1.5802116305732896 msec\nrounds: 471"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1038.9096209076422,
            "unit": "iter/sec",
            "range": "stddev: 0.00007612525630232015",
            "extra": "mean: 962.5476363635472 usec\nrounds: 484"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1137.8072108289377,
            "unit": "iter/sec",
            "range": "stddev: 0.00003797130838044956",
            "extra": "mean: 878.8835142567433 usec\nrounds: 982"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 23287.17849190831,
            "unit": "iter/sec",
            "range": "stddev: 0.00000325713383506033",
            "extra": "mean: 42.94208507687928 usec\nrounds: 7934"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 439.6876967838178,
            "unit": "iter/sec",
            "range": "stddev: 0.0010747917991722536",
            "extra": "mean: 2.2743415549597974 msec\nrounds: 373"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 31.820486097831836,
            "unit": "iter/sec",
            "range": "stddev: 0.005263807538135374",
            "extra": "mean: 31.42629552941171 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 13.073297587881015,
            "unit": "iter/sec",
            "range": "stddev: 0.007273527504704473",
            "extra": "mean: 76.49179507142888 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21412.79285523024,
            "unit": "iter/sec",
            "range": "stddev: 0.000004320761255488339",
            "extra": "mean: 46.70105421375439 usec\nrounds: 7784"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 445.21791237938316,
            "unit": "iter/sec",
            "range": "stddev: 0.00024937539413210383",
            "extra": "mean: 2.246091121212281 msec\nrounds: 231"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.936777421128404,
            "unit": "iter/sec",
            "range": "stddev: 0.00039794406636461775",
            "extra": "mean: 28.623132235294232 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.826998543826633,
            "unit": "iter/sec",
            "range": "stddev: 0.0010293738712692732",
            "extra": "mean: 72.32227564285613 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 15256.97268516612,
            "unit": "iter/sec",
            "range": "stddev: 0.0000058154541192004",
            "extra": "mean: 65.5438022100065 usec\nrounds: 6335"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 444.21169352461743,
            "unit": "iter/sec",
            "range": "stddev: 0.000230953249287168",
            "extra": "mean: 2.2511789189191656 msec\nrounds: 370"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 34.7282525696752,
            "unit": "iter/sec",
            "range": "stddev: 0.00036883616531492195",
            "extra": "mean: 28.794999057142387 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.739672717305881,
            "unit": "iter/sec",
            "range": "stddev: 0.0009923947392900148",
            "extra": "mean: 72.78193742857094 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19582.99479367815,
            "unit": "iter/sec",
            "range": "stddev: 0.000004204782662925549",
            "extra": "mean: 51.06471254962614 usec\nrounds: 4032"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 438.0506435970821,
            "unit": "iter/sec",
            "range": "stddev: 0.0012664926038876475",
            "extra": "mean: 2.282841070129319 msec\nrounds: 385"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 34.7056846880263,
            "unit": "iter/sec",
            "range": "stddev: 0.0004916904452410373",
            "extra": "mean: 28.81372342857154 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 13.364176439772079,
            "unit": "iter/sec",
            "range": "stddev: 0.004359685863128944",
            "extra": "mean: 74.82690792857076 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4255.194925037516,
            "unit": "iter/sec",
            "range": "stddev: 0.00002932644635691644",
            "extra": "mean: 235.00686046507806 usec\nrounds: 1118"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 824.4529907082658,
            "unit": "iter/sec",
            "range": "stddev: 0.0000698974843701132",
            "extra": "mean: 1.212925432098835 msec\nrounds: 486"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 33.25003186551104,
            "unit": "iter/sec",
            "range": "stddev: 0.00041499747652502",
            "extra": "mean: 30.07515914705817 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.628411749881948,
            "unit": "iter/sec",
            "range": "stddev: 0.0021246511446155946",
            "extra": "mean: 79.1865216153843 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 138.3793191762637,
            "unit": "iter/sec",
            "range": "stddev: 0.0001786002647236063",
            "extra": "mean: 7.226513368852668 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 6174.741349510616,
            "unit": "iter/sec",
            "range": "stddev: 0.000009208787295665734",
            "extra": "mean: 161.9501033965181 usec\nrounds: 3327"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 10.287535514045574,
            "unit": "iter/sec",
            "range": "stddev: 0.001157255035069576",
            "extra": "mean: 97.20501072727282 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 134.53076741289976,
            "unit": "iter/sec",
            "range": "stddev: 0.00009732045572138901",
            "extra": "mean: 7.433243853659256 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3168.7326542915407,
            "unit": "iter/sec",
            "range": "stddev: 0.00001513392747066167",
            "extra": "mean: 315.58358154502565 usec\nrounds: 2330"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 10.353511384538479,
            "unit": "iter/sec",
            "range": "stddev: 0.0013344725272166056",
            "extra": "mean: 96.58558945454584 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 133.07655043466232,
            "unit": "iter/sec",
            "range": "stddev: 0.0001610894558157432",
            "extra": "mean: 7.514471909090988 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2625.7029467271846,
            "unit": "iter/sec",
            "range": "stddev: 0.000016545206802581253",
            "extra": "mean: 380.850393319036 usec\nrounds: 1856"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 10.417812774052155,
            "unit": "iter/sec",
            "range": "stddev: 0.0015403655119149956",
            "extra": "mean: 95.98943863636319 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 127.29069568178669,
            "unit": "iter/sec",
            "range": "stddev: 0.0019357849234111846",
            "extra": "mean: 7.856033739495732 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2304.0309013780347,
            "unit": "iter/sec",
            "range": "stddev: 0.000018212020417407658",
            "extra": "mean: 434.0219566507995 usec\nrounds: 1684"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 10.391527416625433,
            "unit": "iter/sec",
            "range": "stddev: 0.0007708376510019373",
            "extra": "mean: 96.23224381817992 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 105.22166333502058,
            "unit": "iter/sec",
            "range": "stddev: 0.00011141823121878856",
            "extra": "mean: 9.503746360823525 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 7.184893097659679,
            "unit": "iter/sec",
            "range": "stddev: 0.0015474278663333363",
            "extra": "mean: 139.18091562499768 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5241.080876500233,
            "unit": "iter/sec",
            "range": "stddev: 0.00001670013010320752",
            "extra": "mean: 190.80033748072148 usec\nrounds: 1286"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1348.5285349023793,
            "unit": "iter/sec",
            "range": "stddev: 0.000044160920180164274",
            "extra": "mean: 741.5490099899076 usec\nrounds: 1001"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 20.32160947061382,
            "unit": "iter/sec",
            "range": "stddev: 0.0009517062309421536",
            "extra": "mean: 49.20870078947515 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.757784758327825,
            "unit": "iter/sec",
            "range": "stddev: 0.0008539059906483746",
            "extra": "mean: 63.4606967499991 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4740.979634317887,
            "unit": "iter/sec",
            "range": "stddev: 0.000018026001322528824",
            "extra": "mean: 210.9268710545465 usec\nrounds: 1489"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1299.9762041840042,
            "unit": "iter/sec",
            "range": "stddev: 0.00004100154609812944",
            "extra": "mean: 769.2448498530022 usec\nrounds: 1019"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 20.46686370226806,
            "unit": "iter/sec",
            "range": "stddev: 0.0004507566263202954",
            "extra": "mean: 48.859464476190546 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.68866533935313,
            "unit": "iter/sec",
            "range": "stddev: 0.0011417541029323565",
            "extra": "mean: 63.74028500000062 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4389.479853626893,
            "unit": "iter/sec",
            "range": "stddev: 0.000009844943572414693",
            "extra": "mean: 227.81742560538936 usec\nrounds: 2023"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1274.1690705050046,
            "unit": "iter/sec",
            "range": "stddev: 0.000035972329413477595",
            "extra": "mean: 784.8252034587998 usec\nrounds: 983"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 20.287050069275423,
            "unit": "iter/sec",
            "range": "stddev: 0.0009076247269837658",
            "extra": "mean: 49.292528809523276 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.738565399584953,
            "unit": "iter/sec",
            "range": "stddev: 0.0007390190695081134",
            "extra": "mean: 63.53819262500071 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4624.259009019966,
            "unit": "iter/sec",
            "range": "stddev: 0.000013165067964746016",
            "extra": "mean: 216.25086268944378 usec\nrounds: 2112"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1299.7381817260336,
            "unit": "iter/sec",
            "range": "stddev: 0.000020320804414898887",
            "extra": "mean: 769.385722493752 usec\nrounds: 818"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 20.241545581834238,
            "unit": "iter/sec",
            "range": "stddev: 0.0006290538425942544",
            "extra": "mean: 49.403342049998855 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.575868827941516,
            "unit": "iter/sec",
            "range": "stddev: 0.0006962732083927463",
            "extra": "mean: 64.20187605882391 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 3021.239291477207,
            "unit": "iter/sec",
            "range": "stddev: 0.000024486166159932827",
            "extra": "mean: 330.9900022884514 usec\nrounds: 437"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 142.7877948121465,
            "unit": "iter/sec",
            "range": "stddev: 0.00026855470355658447",
            "extra": "mean: 7.003399704544869 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 18.668366163979208,
            "unit": "iter/sec",
            "range": "stddev: 0.000662945972108228",
            "extra": "mean: 53.566551631578214 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.503242101671909,
            "unit": "iter/sec",
            "range": "stddev: 0.0006804548225927231",
            "extra": "mean: 133.27572087500351 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 76.66512164085856,
            "unit": "iter/sec",
            "range": "stddev: 0.000540000266741921",
            "extra": "mean: 13.043741125000075 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 58.294972744129616,
            "unit": "iter/sec",
            "range": "stddev: 0.00025816781777324144",
            "extra": "mean: 17.154137877192873 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.829194967678363,
            "unit": "iter/sec",
            "range": "stddev: 0.005238428458484976",
            "extra": "mean: 113.26060911111016 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 67.4867296230193,
            "unit": "iter/sec",
            "range": "stddev: 0.00020577199701372607",
            "extra": "mean: 14.81772795312497 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 52.108786001380196,
            "unit": "iter/sec",
            "range": "stddev: 0.00042773893874628236",
            "extra": "mean: 19.190621711538498 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.831861805809234,
            "unit": "iter/sec",
            "range": "stddev: 0.0011426683182725714",
            "extra": "mean: 113.22640933333459 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 57.86403408944613,
            "unit": "iter/sec",
            "range": "stddev: 0.0006679229215122474",
            "extra": "mean: 17.281892210525825 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 46.92597622872735,
            "unit": "iter/sec",
            "range": "stddev: 0.00027814867476503555",
            "extra": "mean: 21.310158687499303 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.79491707188164,
            "unit": "iter/sec",
            "range": "stddev: 0.00039117352544546836",
            "extra": "mean: 113.70203855555555 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 65.04808904036906,
            "unit": "iter/sec",
            "range": "stddev: 0.00030675176398650575",
            "extra": "mean: 15.373241777777617 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 50.56315191288409,
            "unit": "iter/sec",
            "range": "stddev: 0.0003578931666376573",
            "extra": "mean: 19.77724809804011 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 8.672899120546798,
            "unit": "iter/sec",
            "range": "stddev: 0.0034251848267352375",
            "extra": "mean: 115.30169855555211 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 76.0569446167342,
            "unit": "iter/sec",
            "range": "stddev: 0.0010292554427029674",
            "extra": "mean: 13.148043285714348 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 4.505497849069044,
            "unit": "iter/sec",
            "range": "stddev: 0.0012295688137856171",
            "extra": "mean: 221.95105479999881 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4340.696021982767,
            "unit": "iter/sec",
            "range": "stddev: 0.00002953857603365415",
            "extra": "mean: 230.3777999969725 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 122.28861448787626,
            "unit": "iter/sec",
            "range": "stddev: 0.00007649232803253561",
            "extra": "mean: 8.177376153845788 msec\nrounds: 117"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 5.2426059458771235,
            "unit": "iter/sec",
            "range": "stddev: 0.001287887890988504",
            "extra": "mean: 190.74483383333765 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4739.905535961944,
            "unit": "iter/sec",
            "range": "stddev: 0.00001312358264007558",
            "extra": "mean: 210.97466867492204 usec\nrounds: 830"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 116.88046542219648,
            "unit": "iter/sec",
            "range": "stddev: 0.0020432422732633614",
            "extra": "mean: 8.555749640350871 msec\nrounds: 114"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 5.202402305682518,
            "unit": "iter/sec",
            "range": "stddev: 0.0012123404124268693",
            "extra": "mean: 192.2188906666662 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4311.915484128165,
            "unit": "iter/sec",
            "range": "stddev: 0.000011848930670328478",
            "extra": "mean: 231.9154917764331 usec\nrounds: 608"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 114.42687355647053,
            "unit": "iter/sec",
            "range": "stddev: 0.00012630664582617752",
            "extra": "mean: 8.73920582568825 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 5.228514755803667,
            "unit": "iter/sec",
            "range": "stddev: 0.0016915366829358604",
            "extra": "mean: 191.2589036666669 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4332.729025475608,
            "unit": "iter/sec",
            "range": "stddev: 0.000059943113346953065",
            "extra": "mean: 230.8014173330927 usec\nrounds: 750"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 107.73728748243886,
            "unit": "iter/sec",
            "range": "stddev: 0.0029926066818721808",
            "extra": "mean: 9.281837545455186 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 5.1449180117955,
            "unit": "iter/sec",
            "range": "stddev: 0.002840642511556368",
            "extra": "mean: 194.36655700000452 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 133.08866756312298,
            "unit": "iter/sec",
            "range": "stddev: 0.0001424734072963094",
            "extra": "mean: 7.513787750002887 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 5.3415383873595115,
            "unit": "iter/sec",
            "range": "stddev: 0.0021811230938376222",
            "extra": "mean: 187.21198416666832 msec\nrounds: 6"
          }
        ]
      }
    ]
  }
}