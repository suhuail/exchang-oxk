<template>
  <div v-if="tab === 1" class="bg-black">
    <div
      class="mt-[88px] mx-[180px] rounded-[20px] bg-[#272727] grid grid-cols-5 items-center gap-[20px] min-h-[190px] text-[#fff]"
    >
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">总交易数</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">总 OKT 质押量</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">活跃地址数</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">OKT 总市值</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">TVL</p>
      </div>
    </div>
    <div class="mt-[188px] mx-[198px]">
      <p class="text-[68px] font-[500] text-center text-[#fff]">
        强大的开发社区，流畅的用户体验
      </p>
      <p class="text-[26px] font-[400] text-center text-[#929292]">
        OKT Chain 为开发者提供友好的开发环境、营销支持和技术资源
      </p>
      <div class="mt-[63px] grid grid-cols-1 xl:grid-cols-2 gap-[35px]">
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_ext.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">超级扩展</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              旨在处理高达 6.000 TPS，同时为开发者和用户保持低于 0.01 美元的极低手续费
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_deploy.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">开发友善</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              开发文档完全开源，提供 Open API做 DApp 开发，具有完整的多链预言机支持
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_safety.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">安全优先</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              提供可靠的智能合约审计服务，以进一步实现构建无信任生态系统的愿景
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_wushuang.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">兼容无双</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              100% EVM 兼容和 IBC 跨链支持-Cosmos 生态系统里的 Layer 1 区块链
            </p>
          </div>
        </div>
      </div>
      <div class="mt-[60px] flex justify-center">
        <el-button>开发者文档</el-button>
      </div>
    </div>

    <div class="mt-[200px] mx-[206px] security">
      <p class="text-[64px] font-[500] text-white text-center">OKT Chain 安全卫士</p>
      <div class="mt-[51px] grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">OKT 代币</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              OKT 是矿工和验证者在添加区块，和在 OKTChain
              上投票的奖励代币，并可用作支付链上交易费
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 OKT</el-button>
            <el-button type="secondary">流动质押 OKT</el-button>
          </div>
        </div>
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">链上安全</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              链上安全及数据分析、代码分析，达到双重安全保障
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 获取分析和审计</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[185px]">
      <p class="text-[68px] font-[500] text-center text-white">探索生态系统</p>
      <p class="text-[24px] font-[400] text-[#929292] text-center">
        OKT Chain 致力于提供 DApp 所需的基础设施来促进 Web3 应用程序的增长
      </p>
      <div class="mt-[77px] flex justify-center">
        <div class="min-w-[2090px] grid grid-cols-9 gap-[30px]">
          <div
            v-for="(item, index) in 27"
            :key="index"
            class="flex items-center gap-[20px]"
          >
            <img
              :src="`/images/publicchain/ecosystem/ecosys (${index + 1}).png`"
              alt=""
              class="w-[200px] h-[75px]"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-[210px] mx-[210px]">
      <div class="flex flex-col xl:flex-row justify-between gap-[25px]">
        <div
          class="flex-1 px-[51px] pt-[54px] pb-[65px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">成为我们社区的一份子</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              与优秀的开发者联系并加入最活跃的社区
            </p>
          </div>
          <div class="w-full flex flex-wrap gap-[20px]">
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-x-twitter text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-telegram text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-medium text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-youtube text-white text-[30px]"></i
            ></a>
          </div>
        </div>
        <div
          class="w-[600px] px-[51px] pt-[54px] pb-[76px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">最完整的 OKT Chain 媒体套件</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              共同打造 OKT Chain 品牌
            </p>
          </div>
          <div>
            <el-button type="primary">获取媒体工具包</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[340px] mx-[210px]">
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-[26px]">
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKTC Community Program Now Live: Join Us as an OKTC Agent
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月14日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-amb.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKX powers Web3 innovation as sponsor of Consensus 2023-Web3athon
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From AMB Crypto</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月13日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium1.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKT Chain Boosts Cross-Chainin frastructure with WasmVM integration
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月3日</p>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[255px] text-center pb-[321px]">
      <p class="text-[54px] font-[500] text-white">
        加入 OKT Chain 的开发者、建设者和创作者的行列
      </p>
      <div class="mt-[60px]">
        <el-button>开始建设</el-button>
      </div>
    </div>
  </div>
  <div v-if="tab === 2" class="bg-black">
    <div
      class="mt-[88px] mx-[180px] rounded-[20px] bg-[#272727] grid grid-cols-5 items-center gap-[20px] min-h-[190px] text-[#fff]"
    >
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">总交易数</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">总 OKT 质押量</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">活跃地址数</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">OKT 总市值</p>
      </div>
      <div class="text-center">
        <p class="text-[28px] font-[400]">--</p>
        <p class="text-[18px] font-[400] text-[#929292] mt-[10px]">TVL</p>
      </div>
    </div>
    <div class="mt-[188px] mx-[198px]">
      <p class="text-[68px] font-[500] text-center text-[#fff]">
        强大的开发社区，流畅的用户体验
      </p>
      <p class="text-[26px] font-[400] text-center text-[#929292]">
        OKT Chain 为开发者提供友好的开发环境、营销支持和技术资源
      </p>
      <div class="mt-[63px] grid grid-cols-1 xl:grid-cols-2 gap-[35px]">
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_ext.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">超级扩展</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              旨在处理高达 6.000 TPS，同时为开发者和用户保持低于 0.01 美元的极低手续费
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_deploy.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">开发友善</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              开发文档完全开源，提供 Open API做 DApp 开发，具有完整的多链预言机支持
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_safety.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">安全优先</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              提供可靠的智能合约审计服务，以进一步实现构建无信任生态系统的愿景
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_wushuang.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">兼容无双</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              100% EVM 兼容和 IBC 跨链支持-Cosmos 生态系统里的 Layer 1 区块链
            </p>
          </div>
        </div>
      </div>
      <div class="mt-[60px] flex justify-center">
        <el-button>开发者文档</el-button>
      </div>
    </div>

    <div class="mt-[200px] mx-[206px] security">
      <p class="text-[64px] font-[500] text-white text-center">OKT Chain 安全卫士</p>
      <div class="mt-[51px] grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">OKT 代币</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              OKT 是矿工和验证者在添加区块，和在 OKTChain
              上投票的奖励代币，并可用作支付链上交易费
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 OKT</el-button>
            <el-button type="secondary">流动质押 OKT</el-button>
          </div>
        </div>
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">链上安全</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              链上安全及数据分析、代码分析，达到双重安全保障
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 获取分析和审计</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[185px]">
      <p class="text-[68px] font-[500] text-center text-white">探索生态系统</p>
      <p class="text-[24px] font-[400] text-[#929292] text-center">
        OKT Chain 致力于提供 DApp 所需的基础设施来促进 Web3 应用程序的增长
      </p>
      <div class="mt-[77px] flex justify-center">
        <div class="min-w-[2090px] grid grid-cols-9 gap-[30px]">
          <div
            v-for="(item, index) in 27"
            :key="index"
            class="flex items-center gap-[20px]"
          >
            <img
              :src="`/images/publicchain/ecosystem/ecosys (${index + 1}).png`"
              alt=""
              class="w-[200px] h-[75px]"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-[210px] mx-[210px]">
      <div class="flex flex-col xl:flex-row justify-between gap-[25px]">
        <div
          class="flex-1 px-[51px] pt-[54px] pb-[65px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">成为我们社区的一份子</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              与优秀的开发者联系并加入最活跃的社区
            </p>
          </div>
          <div class="w-full flex flex-wrap gap-[20px]">
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-x-twitter text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-telegram text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-medium text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-youtube text-white text-[30px]"></i
            ></a>
          </div>
        </div>
        <div
          class="w-[600px] px-[51px] pt-[54px] pb-[76px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">最完整的 OKT Chain 媒体套件</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              共同打造 OKT Chain 品牌
            </p>
          </div>
          <div>
            <el-button type="primary">获取媒体工具包</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[340px] mx-[210px]">
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-[26px]">
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKTC Community Program Now Live: Join Us as an OKTC Agent
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月14日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-amb.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKX powers Web3 innovation as sponsor of Consensus 2023-Web3athon
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From AMB Crypto</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月13日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium1.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKT Chain Boosts Cross-Chainin frastructure with WasmVM integration
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月3日</p>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[255px] text-center pb-[321px]">
      <p class="text-[54px] font-[500] text-white">
        加入 OKT Chain 的开发者、建设者和创作者的行列
      </p>
      <div class="mt-[60px]">
        <el-button>开始建设</el-button>
      </div>
    </div>
  </div>
  <div v-if="tab === 3" class="bg-black">
    <div
      class="mt-[88px] mx-[180px] rounded-[20px] bg-[#272727] grid grid-cols-5 items-center gap-[20px] min-h-[190px] text-[#fff]"
    >
      <p>
        资金赎回完成后，凭 NFT(OKTC LST)可领取资金+质押收益
        资金领取完成后，将自动销毁对应的 NFT
      </p>
    </div>
    <div class="mt-[188px] mx-[198px]">
      <p class="text-[68px] font-[500] text-center text-[#fff]">
        强大的开发社区，流畅的用户体验
      </p>
      <p class="text-[26px] font-[400] text-center text-[#929292]">
        OKT Chain 为开发者提供友好的开发环境、营销支持和技术资源
      </p>
      <div class="mt-[63px] grid grid-cols-1 xl:grid-cols-2 gap-[35px]">
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_ext.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">超级扩展</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              旨在处理高达 6.000 TPS，同时为开发者和用户保持低于 0.01 美元的极低手续费
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_deploy.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">开发友善</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              开发文档完全开源，提供 Open API做 DApp 开发，具有完整的多链预言机支持
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_safety.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">安全优先</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              提供可靠的智能合约审计服务，以进一步实现构建无信任生态系统的愿景
            </p>
          </div>
        </div>
        <div
          class="flex gap-[20px] bg-[#121212] rounded-[10px] px-[70px] py-[100px] min-h-[375px]"
        >
          <img
            src="/images/publicchain/oktc_wushuang.png"
            alt=""
            class="w-[146px] h-[146px]"
          />
          <div>
            <p class="text-[44px] font-[500] text-white">兼容无双</p>
            <p class="mt-[11px] text-[20px] font-[400] text-[#929292]">
              100% EVM 兼容和 IBC 跨链支持-Cosmos 生态系统里的 Layer 1 区块链
            </p>
          </div>
        </div>
      </div>
      <div class="mt-[60px] flex justify-center">
        <el-button>开发者文档</el-button>
      </div>
    </div>

    <div class="mt-[200px] mx-[206px] security">
      <p class="text-[64px] font-[500] text-white text-center">OKT Chain 安全卫士</p>
      <div class="mt-[51px] grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">OKT 代币</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              OKT 是矿工和验证者在添加区块，和在 OKTChain
              上投票的奖励代币，并可用作支付链上交易费
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 OKT</el-button>
            <el-button type="secondary">流动质押 OKT</el-button>
          </div>
        </div>
        <div
          class="min-h-[495px] rounded-[20px] bg-[#121212] px-[51px] py-[47px] flex flex-col justify-between"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">链上安全</p>
            <p class="mt-[12px] text-[20px] font-[400] text-[#929292]">
              链上安全及数据分析、代码分析，达到双重安全保障
            </p>
          </div>
          <div class="flex justify-start">
            <el-button type="primary">购买 获取分析和审计</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[185px]">
      <p class="text-[68px] font-[500] text-center text-white">探索生态系统</p>
      <p class="text-[24px] font-[400] text-[#929292] text-center">
        OKT Chain 致力于提供 DApp 所需的基础设施来促进 Web3 应用程序的增长
      </p>
      <div class="mt-[77px] flex justify-center">
        <div class="min-w-[2090px] grid grid-cols-9 gap-[30px]">
          <div
            v-for="(item, index) in 27"
            :key="index"
            class="flex items-center gap-[20px]"
          >
            <img
              :src="`/images/publicchain/ecosystem/ecosys (${index + 1}).png`"
              alt=""
              class="w-[200px] h-[75px]"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-[210px] mx-[210px]">
      <div class="flex flex-col xl:flex-row justify-between gap-[25px]">
        <div
          class="flex-1 px-[51px] pt-[54px] pb-[65px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">成为我们社区的一份子</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              与优秀的开发者联系并加入最活跃的社区
            </p>
          </div>
          <div class="w-full flex flex-wrap gap-[20px]">
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-x-twitter text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-telegram text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-medium text-white text-[30px]"></i
            ></a>
            <a
              href=""
              class="w-[80px] h-[80px] flex items-center justify-center border-[1px] border-[#929292] rounded-[10px]"
              ><i class="fa-brands fa-youtube text-white text-[30px]"></i
            ></a>
          </div>
        </div>
        <div
          class="w-[600px] px-[51px] pt-[54px] pb-[76px] flex flex-col justify-between gap-[20px] min-h-[420px] rounded-[10px] bg-[#121212]"
        >
          <div>
            <p class="text-[34px] font-[500] text-white">最完整的 OKT Chain 媒体套件</p>
            <p class="mt-[14px] text-[20px] font-[400] text-[#929292]">
              共同打造 OKT Chain 品牌
            </p>
          </div>
          <div>
            <el-button type="primary">获取媒体工具包</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[340px] mx-[210px]">
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-[26px]">
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKTC Community Program Now Live: Join Us as an OKTC Agent
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月14日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-amb.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKX powers Web3 innovation as sponsor of Consensus 2023-Web3athon
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From AMB Crypto</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月13日</p>
          </div>
        </div>
        <div
          class="px-[32px] pt-[29px] pb-[34px] bg-[#121212] rounded-[20px] flex flex-col gap-[33px]"
        >
          <img
            src="/images/publicchain/data-medium1.jpg"
            alt=""
            class="w-[429px] h-[250px] rounded-[10px]"
          />
          <p class="text-[22px] font-[500] text-[#fff]">
            OKT Chain Boosts Cross-Chainin frastructure with WasmVM integration
          </p>
          <div class="flex justify-between">
            <p class="text-[18px] font-[400] text-[#929292]">From Medium</p>
            <p class="text-[18px] font-[400] text-[#929292]">2023年4月3日</p>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[255px] text-center pb-[321px]">
      <p class="text-[54px] font-[500] text-white">
        加入 OKT Chain 的开发者、建设者和创作者的行列
      </p>
      <div class="mt-[60px]">
        <el-button>开始建设</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "liquidityStaking",
  data() {
    return {
      tab: 1,
    };
  },
};
</script>
<style scoped>
.bg-img {
  background-image: url("/images/publicchain/oktc_back.png");
  background-size: cover;
  background-position: center;
}

.el-button {
  background-color: #272727;
  color: #fff;
  border: none;
  font-weight: normal;
  font-size: 24px;
  border-radius: 999px;
  min-width: 300px;
  height: 80px;
}

.security /deep/ .el-button {
  height: 75px;
  font-size: 22px;
  padding: 22px 53px;
  width: auto;
  min-width: 0px;
}

.security /deep/ .el-button--primary {
  background-color: #272727;
  color: white;
}

.security /deep/ .el-button--secondary {
  border: solid 1px #272727;
  background-color: transparent;
  color: #fff;
}
</style>
