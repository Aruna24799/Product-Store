import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  GridItem,
  HStack,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  VStack,
} from "@chakra-ui/react";

const ProductPageSkeleton = () => {
  return (
    <Container maxW="container.xl" py={8}>
      <Skeleton height="36px" width="160px" mb={6} />

      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={12}>
        <GridItem>
          <Skeleton h={{ base: "400px", md: "550px" }} borderRadius="2xl" />

          <HStack mt={4} justify="center" spacing={3}>
            {[1, 2, 3, 4].map((item) => (
              <Skeleton
                key={item}
                boxSize="60px"
                borderRadius="md"
              />
            ))}
          </HStack>
        </GridItem>

        <GridItem>
          <VStack align="stretch" spacing={6}>
            <Skeleton height="28px" width="140px" borderRadius="full" />

            <Skeleton height="50px" />

            <HStack>
              {[1, 2, 3, 4, 5].map((item) => (
                <SkeletonCircle key={item} size="4" />
              ))}
              <Skeleton height="18px" width="100px" />
            </HStack>

            <HStack>
              <Skeleton height="24px" width="80px" />
              <Skeleton height="20px" width="120px" />
            </HStack>

            <Skeleton height="45px" width="180px" />

            <Divider />

            <Skeleton height="28px" width="180px" />
            <SkeletonText noOfLines={5} spacing={4} />

            <Divider />

            <Skeleton height="22px" width="90px" />

            <HStack>
              <SkeletonCircle size="10" />
              <Skeleton height="40px" width="60px" />
              <SkeletonCircle size="10" />
            </HStack>

            <Button isDisabled h="60px">
              Loading...
            </Button>

            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              {[1, 2, 3, 4].map((item) => (
                <Box
                  key={item}
                  p={4}
                  borderWidth="1px"
                  borderRadius="lg"
                >
                  <SkeletonCircle size="8" mb={3} />
                  <Skeleton height="18px" mb={2} />
                  <Skeleton height="14px" />
                </Box>
              ))}
            </Grid>
          </VStack>
        </GridItem>
      </Grid>
    </Container>
  );
};

export default ProductPageSkeleton;